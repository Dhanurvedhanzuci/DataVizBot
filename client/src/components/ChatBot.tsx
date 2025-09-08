import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import type { ChatConversation } from "@shared/schema";

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: conversations } = useQuery<ChatConversation[]>({
    queryKey: ["/api/chat-conversations"],
    enabled: isOpen,
  });

  const currentConversation = conversations?.find(c => c.id === currentConversationId) || conversations?.[0];
  const messages: Message[] = currentConversation?.messages as Message[] || [];

  const createConversationMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/chat-conversations", {
        messages: [{
          role: 'assistant',
          content: "Hi! I'm your data assistant. I can help you analyze your uploaded files and create visualizations. What would you like to know?",
          timestamp: new Date().toISOString()
        }]
      });
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentConversationId(data.id);
    }
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (messageText: string) => {
      if (!currentConversationId) return;
      const response = await apiRequest("POST", `/api/chat/${currentConversationId}/message`, {
        message: messageText
      });
      return response.json();
    },
    onSuccess: () => {
      setMessage("");
      // Refresh conversations to get updated messages
      // The query will automatically refetch due to the mutation
    }
  });

  useEffect(() => {
    if (isOpen && !currentConversationId && !conversations?.length && !createConversationMutation.isPending) {
      createConversationMutation.mutate();
    }
  }, [isOpen, currentConversationId, conversations, createConversationMutation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim() || sendMessageMutation.isPending) return;
    sendMessageMutation.mutate(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Container */}
      <div className={cn(
        "fixed bottom-24 right-6 w-80 h-96 bg-card border border-border rounded-lg shadow-lg z-50 transition-all duration-300 transform-gpu",
        isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0"
      )} style={{ transformOrigin: "bottom right" }}>
        <Card className="h-full flex flex-col">
          <CardHeader className="p-4 bg-primary rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <span className="material-icons text-primary-foreground text-sm">smart_toy</span>
                </div>
                <div>
                  <h4 className="font-medium text-primary-foreground">Data Assistant</h4>
                  <p className="text-xs text-primary-foreground/80">Ask about your data</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/20"
                data-testid="button-close-chatbot"
              >
                <span className="material-icons text-sm">close</span>
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-4 overflow-y-auto space-y-4" data-testid="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-start space-x-3",
                  msg.role === 'user' ? "justify-end" : ""
                )}
              >
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-primary-foreground text-xs">smart_toy</span>
                  </div>
                )}
                
                <div className={cn(
                  "p-3 rounded-lg max-w-xs text-sm",
                  msg.role === 'user'
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-muted text-foreground rounded-tl-none"
                )}>
                  <p>{msg.content}</p>
                </div>
                
                {msg.role === 'user' && (
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary-foreground text-xs font-medium">U</span>
                  </div>
                )}
              </div>
            ))}
            
            {sendMessageMutation.isPending && (
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="material-icons text-primary-foreground text-xs">smart_toy</span>
                </div>
                <div className="bg-muted p-3 rounded-lg rounded-tl-none max-w-xs">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </CardContent>
          
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <Input
                type="text"
                placeholder="Ask about your data..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 text-sm"
                disabled={sendMessageMutation.isPending}
                data-testid="input-chat-message"
              />
              <Button
                size="icon"
                onClick={handleSendMessage}
                disabled={!message.trim() || sendMessageMutation.isPending}
                data-testid="button-send-message"
              >
                <span className="material-icons text-sm">send</span>
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Floating Action Button */}
      <Button
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40 transition-all",
          isOpen ? "" : "animate-pulse"
        )}
        data-testid="button-toggle-chatbot"
      >
        <span className="material-icons">chat</span>
      </Button>
    </>
  );
}
