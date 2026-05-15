import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { Send, ArrowLeft, Bot, User } from 'lucide-react-native';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
}

const AiAssistantScreen = ({ navigation }: any) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Namaste! I am your Namma Railway Assistant. How can I help you today?', sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = getAiResponse(inputText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const getAiResponse = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('platform')) return "You can check the platform number on the Home screen. Just select your station and look for the PF badge next to the train name.";
    if (q.includes('coach') || q.includes('general')) return "The Coach Layout button on each train card shows the exact sequence of coaches. General coaches are usually near the engine or at the end.";
    if (q.includes('kannada')) return "Our app is Kannada-first! You can toggle the language in the top right corner of the Home screen or use the 'Help Me' button for audio announcements.";
    if (q.includes('ticket')) return "I cannot book tickets yet, but you can use the UTS or IRCTC app for ticket booking.";
    return "I am still learning, but I can help you with platform info, coach sequences, and Kannada assistance. Try asking about 'platforms' or 'coach layouts'.";
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color={Colors.primary} size={24} />
        </TouchableOpacity>
        <Bot color={Colors.primary} size={24} />
        <Text style={styles.headerTitle}>Namma AI Assistant</Text>
      </View>

      <ScrollView 
        style={styles.chatContainer}
        ref={scrollViewRef}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View key={msg.id} style={[
            styles.messageWrapper,
            msg.sender === 'user' ? styles.userWrapper : styles.aiWrapper
          ]}>
            <View style={[
              styles.messageBox,
              msg.sender === 'user' ? styles.userBox : styles.aiBox
            ]}>
              <Text style={[
                styles.messageText,
                msg.sender === 'user' ? styles.userText : styles.aiText
              ]}>{msg.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask a question..."
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Send color={Colors.white} size={20} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  messageWrapper: {
    marginBottom: 16,
    flexDirection: 'row',
  },
  userWrapper: {
    justifyContent: 'flex-end',
  },
  aiWrapper: {
    justifyContent: 'flex-start',
  },
  messageBox: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  userBox: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  aiBox: {
    backgroundColor: Colors.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  messageText: {
    fontSize: 16,
  },
  userText: {
    color: Colors.white,
  },
  aiText: {
    color: Colors.black,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.gray,
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AiAssistantScreen;
