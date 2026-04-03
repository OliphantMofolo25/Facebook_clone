import React, { createContext, useState, useContext, useEffect } from 'react';
import { COLORS } from '../theme/colors';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [currentUser, setCurrentUser] = useState({
    id: 'current_user',
    name: 'Molefe Mofolo',
    username: '@molefe.mofolo',
    initials: 'MM',
    bio: 'Software Engineering Student @ Limkokwing',
    location: 'Maseru, Lesotho',
    birthDate: '25 Nov 2004',
    followers: 234,
    following: 189,
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    const initialPosts = [
      {
        id: '1',
        user: {
          id: 'user2',
          name: 'Bizzy Mejaro',
          username: '@bizzy.mejaro',
          initials: 'BM',
        },
        content: 'Cricket Player National team 💪',
        image: null,
        reactions: 89,
        comments: 23,
        shares: 8,
        reaction: { id: 'love', emoji: '❤️', label: 'Love', color: COLORS.reactionLove },
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        id: '2',
        user: {
          id: 'user3',
          name: 'Kaytor Matooane',
          username: '@kaytor.matooane',
          initials: 'KM',
        },
        content: 'Ke tshepe ke thata ntho e thata ea Maputsoe',
        image: null,
        reactions: 234,
        comments: 56,
        shares: 34,
        reaction: null,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: '3',
        user: {
          id: 'user4',
          name: 'Thaabe Jr',
          username: '@thaabejr',
          initials: 'TJ',
        },
        content: 'Pray work and Conquer 💪',
        image: null,
        reactions: 156,
        comments: 34,
        shares: 23,
        reaction: null,
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: '4',
        user: {
          id: 'user5',
          name: 'Tinah Mokwenah',
          username: '@tinah.mokwenah',
          initials: 'TM',
        },
        content: 'Just finished reading an incredible book! Highly recommend "Atomic Habits" 📚',
        image: null,
        reactions: 256,
        comments: 67,
        shares: 34,
        reaction: null,
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: '5',
        user: {
          id: 'user6',
          name: 'Limkokwing University',
          username: '@limkokwing',
          initials: 'LU',
        },
        content: 'Be the Best! 🚀',
        image: null,
        reactions: 567,
        comments: 89,
        shares: 123,
        reaction: { id: 'love', emoji: '❤️', label: 'Love', color: COLORS.reactionLove },
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
    ];

    const initialStories = [
      {
        id: 'story1',
        userId: 'user2',
        userName: 'Bizzy Mejaro',
        userInitials: 'BM',
        storyImage: null,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        viewed: false,
      },
      {
        id: 'story2',
        userId: 'user3',
        userName: 'Kaytor Matooane',
        userInitials: 'KM',
        storyImage: null,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        viewed: false,
      },
      {
        id: 'story3',
        userId: 'user4',
        userName: 'Thaabe Jr',
        userInitials: 'TJ',
        storyImage: null,
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        viewed: true,
      },
      {
        id: 'story4',
        userId: 'user5',
        userName: 'Tinah Mokwenah',
        userInitials: 'TM',
        storyImage: null,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        viewed: false,
      },
      {
        id: 'story5',
        userId: 'user6',
        userName: 'Limkokwing University',
        userInitials: 'LU',
        storyImage: null,
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        viewed: false,
      },
    ];

    setPosts(initialPosts);
    setStories(initialStories);
  };

  const addPost = (content, imageUri) => {
    const newPost = {
      id: Date.now().toString(),
      user: {
        id: currentUser.id,
        name: currentUser.name,
        username: currentUser.username,
        initials: currentUser.initials,
      },
      content: content,
      image: null,
      reactions: 0,
      comments: 0,
      shares: 0,
      reaction: null,
      timestamp: new Date(),
    };
    setPosts([newPost, ...posts]);
    return newPost;
  };

  const addStory = (imageUri) => {
    const newStory = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userInitials: currentUser.initials,
      storyImage: null,
      timestamp: new Date(),
      viewed: false,
    };
    setStories([newStory, ...stories]);
    return newStory;
  };

  const markStoryAsViewed = (storyId) => {
    setStories(stories.map(story => 
      story.id === storyId ? { ...story, viewed: true } : story
    ));
  };

  const addReaction = (postId, reaction) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const hadReaction = post.reaction !== null;
        return {
          ...post,
          reaction: reaction,
          reactions: hadReaction ? post.reactions : post.reactions + 1,
        };
      }
      return post;
    }));
  };

  const removeReaction = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId && post.reaction !== null) {
        return {
          ...post,
          reaction: null,
          reactions: post.reactions - 1,
        };
      }
      return post;
    }));
  };

  const addComment = (postId, commentText) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: post.comments + 1,
        };
      }
      return post;
    }));
  };

  const sharePost = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          shares: post.shares + 1,
        };
      }
      return post;
    }));
  };

  const deletePost = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  const getUnviewedStoriesCount = () => {
    return stories.filter(story => !story.viewed && story.userId !== currentUser.id).length;
  };

  return (
    <AppContext.Provider value={{
      posts,
      stories,
      currentUser,
      addPost,
      deletePost,
      addStory,
      markStoryAsViewed,
      addReaction,
      removeReaction,
      addComment,
      sharePost,
      getUnviewedStoriesCount,
    }}>
      {children}
    </AppContext.Provider>
  );
};