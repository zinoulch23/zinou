import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { PortfolioItem, Post, ServiceRequest, Chat, Notification, Transaction, Dispute, Withdrawal, Rating, Comment } from '@/types';
import {
  MOCK_PORTFOLIO, MOCK_POSTS, MOCK_REQUESTS, MOCK_CHATS,
  MOCK_NOTIFICATIONS, MOCK_TRANSACTIONS, MOCK_DISPUTES, MOCK_WITHDRAWALS, MOCK_RATINGS,
} from '@/data/mockData';

interface DataContextType {
  portfolio: PortfolioItem[];
  posts: Post[];
  requests: ServiceRequest[];
  chats: Chat[];
  notifications: Notification[];
  transactions: Transaction[];
  disputes: Dispute[];
  withdrawals: Withdrawal[];
  ratings: Rating[];
  addPortfolioItem: (item: PortfolioItem) => void;
  updatePortfolioItem: (id: string, updates: Partial<PortfolioItem>) => void;
  deletePortfolioItem: (id: string) => void;
  addPost: (post: Post) => void;
  updatePost: (id: string, updates: Partial<Post>) => void;
  deletePost: (id: string) => void;
  toggleLikePost: (postId: string, userId: string) => void;
  addComment: (postId: string, comment: Comment) => void;
  addRequest: (request: ServiceRequest) => void;
  updateRequest: (id: string, updates: Partial<ServiceRequest>) => void;
  sendMessage: (chatId: string, message: any) => void;
  markChatRead: (chatId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notification: Notification) => void;
  addTransaction: (tx: Transaction) => void;
  addWithdrawal: (w: Withdrawal) => void;
  updateDispute: (id: string, updates: Partial<Dispute>) => void;
  addRating: (rating: Rating) => void;
  getDesignerPortfolio: (designerId: string) => PortfolioItem[];
  getDesignerById: (id: string) => any;
  getRatingsForDesigner: (designerId: string) => Rating[];
  getAverageRating: (designerId: string) => number;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(MOCK_PORTFOLIO);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [requests, setRequests] = useState<ServiceRequest[]>(MOCK_REQUESTS);
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [disputes, setDisputes] = useState<Dispute[]>(MOCK_DISPUTES);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(MOCK_WITHDRAWALS);
  const [ratings, setRatings] = useState<Rating[]>(MOCK_RATINGS);

  const addPortfolioItem = useCallback((item: PortfolioItem) => {
    setPortfolio(prev => [item, ...prev]);
  }, []);

  const updatePortfolioItem = useCallback((id: string, updates: Partial<PortfolioItem>) => {
    setPortfolio(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePortfolioItem = useCallback((id: string) => {
    setPortfolio(prev => prev.filter(p => p.id !== id));
  }, []);

  const addPost = useCallback((post: Post) => {
    setPosts(prev => [post, ...prev]);
  }, []);

  const updatePost = useCallback((id: string, updates: Partial<Post>) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePost = useCallback((id: string) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  }, []);

  const toggleLikePost = useCallback((postId: string, userId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const likedBy = p.likedBy.includes(userId)
          ? p.likedBy.filter(id => id !== userId)
          : [...p.likedBy, userId];
        return { ...p, likedBy, likes: likedBy.length };
      }
      return p;
    }));
  }, []);

  const addComment = useCallback((postId: string, comment: Comment) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, commentsList: [...p.commentsList, comment] } : p));
  }, []);

  const addRequest = useCallback((request: ServiceRequest) => {
    setRequests(prev => [request, ...prev]);
  }, []);

  const updateRequest = useCallback((id: string, updates: Partial<ServiceRequest>) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  const sendMessage = useCallback((chatId: string, message: any) => {
    setChats(prev => prev.map(c => {
      if (c.id === chatId) {
        return { ...c, messages: [...c.messages, message], lastMessage: message.content, lastMessageTime: message.timestamp, unread: c.unread + 1 };
      }
      return c;
    }));
  }, []);

  const markChatRead = useCallback((chatId: string) => {
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, unread: 0 } : c));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const addNotification = useCallback((notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  }, []);

  const addTransaction = useCallback((tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  }, []);

  const addWithdrawal = useCallback((w: Withdrawal) => {
    setWithdrawals(prev => [w, ...prev]);
  }, []);

  const updateDispute = useCallback((id: string, updates: Partial<Dispute>) => {
    setDisputes(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const addRating = useCallback((rating: Rating) => {
    setRatings(prev => [rating, ...prev]);
  }, []);

  const getDesignerPortfolio = useCallback((designerId: string) => {
    return portfolio.filter(p => p.designerId === designerId);
  }, [portfolio]);

  const getDesignerById = useCallback((id: string) => {
    const designers = [
      { id: '1', name: 'Sarah Chen', avatar: '/avatar-1.jpg', bio: 'Creative designer specializing in brand identity and UI/UX.', skills: ['Logo Design', 'Branding', 'UI/UX'], followers: 1240, verified: true, rating: 4.9, completedProjects: 87, price: 75 },
      { id: '2', name: 'Marcus Rivera', avatar: '/avatar-2.jpg', bio: 'Illustrator and motion graphics artist.', skills: ['Illustration', 'Motion Graphics', 'Branding'], followers: 892, verified: true, rating: 4.8, completedProjects: 64, price: 60 },
      { id: '3', name: 'Elena Volkov', avatar: '/avatar-3.jpg', bio: 'Senior creative director with expertise in brand systems.', skills: ['Branding', 'Packaging', 'UI/UX'], followers: 2100, verified: true, rating: 5.0, completedProjects: 132, price: 120 },
      { id: '4', name: 'David Kim', avatar: '/avatar-4.jpg', bio: 'UI/UX designer focused on intuitive digital products.', skills: ['UI/UX', 'Web Design', 'Mobile Design'], followers: 756, verified: true, rating: 4.7, completedProjects: 55, price: 85 },
      { id: '5', name: 'Alex Morgan', avatar: '/avatar-5.jpg', bio: 'Freelance illustrator and visual artist.', skills: ['Illustration', 'Character Design', 'Digital Art'], followers: 1560, verified: true, rating: 4.9, completedProjects: 98, price: 70 },
      { id: '7', name: 'Jessica Adams', avatar: '/avatar-1.jpg', bio: 'Video editor and motion graphics designer.', skills: ['Video Editing', 'Motion Graphics', 'Branding'], followers: 650, verified: true, rating: 4.6, completedProjects: 42, price: 55 },
      { id: '8', name: 'Ryan Patel', avatar: '/avatar-4.jpg', bio: 'Full-stack web designer specializing in responsive layouts.', skills: ['Web Design', 'UI/UX', 'Branding'], followers: 980, verified: true, rating: 4.8, completedProjects: 71, price: 80 },
      { id: '9', name: 'Olivia Torres', avatar: '/avatar-3.jpg', bio: 'Packaging and print designer focused on sustainable design.', skills: ['Packaging', 'Print Design', 'Branding'], followers: 1120, verified: true, rating: 4.9, completedProjects: 88, price: 95 },
      { id: '10', name: 'James Wilson', avatar: '/avatar-5.jpg', bio: '3D artist and product visualization specialist.', skills: ['3D Design', 'Product Viz', 'Branding'], followers: 430, verified: true, rating: 4.5, completedProjects: 35, price: 65 },
    ];
    return designers.find(d => d.id === id);
  }, []);

  const getRatingsForDesigner = useCallback((designerId: string) => {
    return ratings.filter(r => r.designerId === designerId);
  }, [ratings]);

  const getAverageRating = useCallback((designerId: string) => {
    const designerRatings = ratings.filter(r => r.designerId === designerId);
    if (designerRatings.length === 0) return 0;
    return Number((designerRatings.reduce((sum, r) => sum + r.rating, 0) / designerRatings.length).toFixed(1));
  }, [ratings]);

  return (
    <DataContext.Provider value={{
      portfolio, posts, requests, chats, notifications, transactions, disputes, withdrawals, ratings,
      addPortfolioItem, updatePortfolioItem, deletePortfolioItem,
      addPost, updatePost, deletePost, toggleLikePost, addComment,
      addRequest, updateRequest,
      sendMessage, markChatRead,
      markNotificationRead, markAllNotificationsRead, addNotification,
      addTransaction, addWithdrawal,
      updateDispute,
      addRating,
      getDesignerPortfolio,
      getDesignerById,
      getRatingsForDesigner,
      getAverageRating,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
