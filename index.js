import express from "express"
import dotenv from 'dotenv';
dotenv.config(); // loads variables from .env into process.env
const app = express()
const port = process.env.PORT || 3000;



export const db = {
  users: [
    {
      id: "u1",
      name: "Anurag Kumar",
      email: "anurag.kumar@example.com",
      passwordHash: "hashed_pw_abc123", // fake hash
      role: "student",
      createdAt: "2025-07-01T10:00:00.000Z",
      profile: {
        college: "ABC Institute of Tech",
        year: 4,
        skills: ["JavaScript", "React", "Node.js", "MongoDB"],
        bio: "Web dev, placements focused, loves MCU & space"
      },
      isActive: true
    },
    {
      id: "u2",
      name: "Meera Joshi",
      email: "meera.joshi@example.com",
      passwordHash: "hashed_pw_def456",
      role: "instructor",
      createdAt: "2024-11-12T08:30:00.000Z",
      profile: { college: "XYZ University", year: null, skills: ["Python", "Data Science"], bio: "Loves teaching" },
      isActive: true
    },
    {
      id: "u3",
      name: "Ravi Patel",
      email: "ravi.patel@example.com",
      passwordHash: "hashed_pw_ghi789",
      role: "recruiter",
      createdAt: "2025-03-05T12:15:00.000Z",
      profile: { company: "TechHire", position: "Hiring Manager" },
      isActive: false
    }
  ],

  posts: [
    {
      id: "p1",
      authorId: "u1",
      title: "How I prepared for my placement",
      content: "Notes, mock interviews, and DSA practice schedule...",
      tags: ["placements", "dsa", "interview"],
      likes: 152,
      rePosts: ["p3"],
      createdAt: "2025-08-20T14:00:00.000Z",
      commentsCount: 2
    },
    {
      id: "p2",
      authorId: "u2",
      title: "Intro to Data Frames",
      content: "Dataframes are ...",
      tags: ["data-science", "pandas"],
      likes: 87,
      rePosts: [],
      createdAt: "2025-04-10T09:00:00.000Z",
      commentsCount: 1
    },
    {
      id: "p3",
      authorId: "u3",
      title: "Repost: How I prepared for my placement",
      content: "Reposting a helpful guide by Anurag",
      tags: ["repost"],
      likes: 23,
      parentPostId: "p1",
      createdAt: "2025-08-21T08:00:00.000Z",
      commentsCount: 0
    }
  ],

  comments: [
    {
      id: "c1",
      postId: "p1",
      authorId: "u2",
      content: "Great schedule! Can you share resources?",
      createdAt: "2025-08-20T15:10:00.000Z",
      likes: 5
    },
    {
      id: "c2",
      postId: "p1",
      authorId: "u3",
      content: "Nice — congrats on progress!",
      createdAt: "2025-08-20T16:05:00.000Z",
      likes: 2
    },
    {
      id: "c3",
      postId: "p2",
      authorId: "u1",
      content: "Could you add an example with real data?",
      createdAt: "2025-04-10T10:00:00.000Z",
      likes: 1
    }
  ],

  courses: [
    {
      id: "course1",
      title: "Fullstack Web Dev",
      instructorId: "u2",
      description: "HTML, CSS, JS, React, Node.js",
      price: 0,
      category: "development",
      rating: 4.7,
      createdAt: "2024-09-01T07:00:00.000Z",
      bannerImageUrl: "https://example.com/images/course1.jpg"
    },
    {
      id: "course2",
      title: "DSA Masterclass",
      instructorId: "u1",
      description: "Deep DSA problems & patterns",
      price: 499,
      category: "programming",
      rating: 4.9,
      createdAt: "2025-06-05T11:30:00.000Z"
    }
  ],

  jobs: [
    {
      id: "job1",
      title: "Backend Engineer (Node.js)",
      company: "InnoTech",
      postedBy: "u3",
      location: "Remote",
      type: "full-time",
      salaryRange: { min: 600000, max: 1200000 }, // INR/year
      requirements: ["Node.js", "Express", "SQL or NoSQL", "Git"],
      createdAt: "2025-09-17T09:00:00.000Z",
      applicants: ["u1"]
    },
    {
      id: "job2",
      title: "Frontend Intern",
      company: "StartupX",
      postedBy: "u2",
      location: "Bengaluru",
      type: "internship",
      salaryRange: { min: 0, max: 150000 },
      requirements: ["React", "CSS", "Good communication"],
      createdAt: "2025-06-01T10:00:00.000Z",
      applicants: []
    }
  ],

  todos: [
    {
      id: "t1",
      userId: "u1",
      title: "Revise JavaScript module 6 (Arrays)",
      description: "Sort pitfalls, map vs forEach, spread operator",
      dueDate: "2025-10-09",
      completed: false,
      priority: "high",
      createdAt: "2025-07-06T08:00:00.000Z"
    },
    {
      id: "t2",
      userId: "u1",
      title: "Mock HR interview practice",
      description: "Simulate common HR Qs",
      dueDate: "2025-07-20",
      completed: true,
      priority: "medium",
      createdAt: "2025-07-09T07:30:00.000Z"
    }
  ],

  notes: [
    {
      id: "n1",
      userId: "u1",
      title: "DB schema ideas for BuzzTalk",
      content: "Users, posts, comments, reposts, parentPost, rePosts arrays...",
      tags: ["design", "schema"],
      createdAt: "2025-06-27T13:00:00.000Z"
    },
    {
      id: "n2",
      userId: "u2",
      title: "Lecture: Dataframes",
      content: "Pandas operations, merge, groupby examples",
      tags: ["lecture"]
    }
  ],

  messages: [
    {
      id: "m1",
      from: "u3",
      to: "u1",
      subject: "Interview at TechHire",
      body: "Hi Anurag, we'd like to invite you for an interview next week.",
      read: false,
      sentAt: "2025-09-20T06:00:00.000Z"
    },
    {
      id: "m2",
      from: "u1",
      to: "u2",
      subject: "Course feedback",
      body: "Loved your lecture on dataframes!",
      read: true,
      sentAt: "2025-04-11T12:00:00.000Z"
    }
  ],

  products: [
    {
      id: "prod1",
      name: "Dev Sticker Pack",
      price: 199,
      image: "https://example.com/stickers.jpg",
      rating: 4.5,
      inStock: true,
      description: "A pack of fun developer stickers",
      createdAt: "2025-01-10T10:00:00.000Z"
    },
    {
      id: "prod2",
      name: "Mechanical Keyboard (TKL)",
      price: 3499,
      image: "https://example.com/keyboard.jpg",
      rating: 4.8,
      inStock: false,
      description: "Compact mechanical keyboard with hot-swappable switches"
    }
  ]
};



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter",(req,res)=>{
    res.send("anurag211824")
})

app.get("/login",(req,res)=>{
    res.send("<h1>Hello Welcome anurag211824</h1>")
   
})

app.get("/youtube",(req,res)=>{
    res.send("chai aur youTube")
})

app.get("/db",(req,res)=>{
    res.json(db)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
