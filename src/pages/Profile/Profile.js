import React, { useState } from 'react';
import './Profile.css';

function Profile() {
  const [activeTab, setActiveTab] = useState('about');

  const userProfile = {
    name: "John Doe",
    title: "Software Engineer at Tech Corp",
    location: "San Francisco, CA",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    banner: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=300&fit=crop",
    connections: 500,
    followers: 1234,
    about: "Passionate software engineer with 5+ years of experience in full-stack development. Specialized in React, Node.js, and cloud technologies. Always eager to learn new technologies and solve complex problems.",
    experience: [
      {
        title: "Senior Software Engineer",
        company: "Tech Corp",
        duration: "2022 - Present",
        description: "Leading development of React applications and microservices architecture."
      },
      {
        title: "Software Engineer",
        company: "StartupXYZ",
        duration: "2020 - 2022",
        description: "Developed web applications using React, Node.js, and AWS services."
      },
      {
        title: "Junior Developer",
        company: "WebSolutions Inc",
        duration: "2019 - 2020",
        description: "Built responsive websites and learned modern development practices."
      }
    ],
    education: [
      {
        school: "University of California, Berkeley",
        degree: "Bachelor of Science in Computer Science",
        duration: "2015 - 2019"
      }
    ],
    skills: [
      "JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "MongoDB", "PostgreSQL"
    ]
  };

  const posts = [
    {
      id: 1,
      content: "Excited to share that I just completed a major project using React and Node.js! The learning never stops in tech. 🚀",
      time: "2 days ago",
      likes: 45,
      comments: 12,
      shares: 3
    },
    {
      id: 2,
      content: "Great article on the future of web development. Always important to stay updated with industry trends.",
      time: "1 week ago",
      likes: 23,
      comments: 7,
      shares: 5
    }
  ];

  return (
    <div className="profile">
      <div className="container">
        <div className="profile__content">
          <div className="profile__header">
            <div className="profile__banner">
              <img 
                src={userProfile.banner} 
                alt="Profile banner"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/1200x300/0a66c2/ffffff?text=Profile+Banner';
                }}
              />
            </div>
            <div className="profile__info">
              <div className="profile__avatar">
                <img 
                  src={userProfile.image} 
                  alt={userProfile.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/150x150/0a66c2/ffffff?text=' + userProfile.name.charAt(0);
                  }}
                />
              </div>
              <div className="profile__details">
                <h1>{userProfile.name}</h1>
                <h2>{userProfile.title}</h2>
                <p>
                  <i className="fas fa-map-marker-alt"></i>
                  {userProfile.location}
                </p>
                <div className="profile__stats">
                  <span>{userProfile.connections}+ connections</span>
                  <span>{userProfile.followers} followers</span>
                </div>
              </div>
              <div className="profile__actions">
                <button className="edit__profile__btn">Edit profile</button>
                <button className="more__btn">More</button>
              </div>
            </div>
          </div>

          <div className="profile__body">
            <div className="profile__left">
              <div className="profile__card">
                <div className="profile__tabs">
                  <button 
                    className={activeTab === 'about' ? 'active' : ''}
                    onClick={() => setActiveTab('about')}
                  >
                    About
                  </button>
                  <button 
                    className={activeTab === 'experience' ? 'active' : ''}
                    onClick={() => setActiveTab('experience')}
                  >
                    Experience
                  </button>
                  <button 
                    className={activeTab === 'education' ? 'active' : ''}
                    onClick={() => setActiveTab('education')}
                  >
                    Education
                  </button>
                  <button 
                    className={activeTab === 'skills' ? 'active' : ''}
                    onClick={() => setActiveTab('skills')}
                  >
                    Skills
                  </button>
                </div>

                <div className="tab__content">
                  {activeTab === 'about' && (
                    <div className="about__section">
                      <h3>About</h3>
                      <p>{userProfile.about}</p>
                    </div>
                  )}

                  {activeTab === 'experience' && (
                    <div className="experience__section">
                      <h3>Experience</h3>
                      {userProfile.experience.map((exp, index) => (
                        <div key={index} className="experience__item">
                          <h4>{exp.title}</h4>
                          <h5>{exp.company}</h5>
                          <span className="duration">{exp.duration}</span>
                          <p>{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'education' && (
                    <div className="education__section">
                      <h3>Education</h3>
                      {userProfile.education.map((edu, index) => (
                        <div key={index} className="education__item">
                          <h4>{edu.school}</h4>
                          <h5>{edu.degree}</h5>
                          <span className="duration">{edu.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="skills__section">
                      <h3>Skills</h3>
                      <div className="skills__list">
                        {userProfile.skills.map((skill, index) => (
                          <span key={index} className="skill__tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="profile__right">
              <div className="profile__card">
                <h3>Activity</h3>
                <div className="activity__posts">
                  {posts.map((post) => (
                    <div key={post.id} className="activity__post">
                      <p>{post.content}</p>
                      <div className="post__stats">
                        <span>{post.likes} likes</span>
                        <span>{post.comments} comments</span>
                        <span>{post.shares} shares</span>
                      </div>
                      <span className="post__time">{post.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile__card">
                <h3>People also viewed</h3>
                <div className="suggestions">
                  <div className="suggestion__item">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=48&h=48&fit=crop&crop=face" 
                      alt="Sarah Johnson"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=S';
                      }}
                    />
                    <div>
                      <h4>Sarah Johnson</h4>
                      <p>Product Manager at Google</p>
                    </div>
                  </div>
                  <div className="suggestion__item">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face" 
                      alt="Michael Chen"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=M';
                      }}
                    />
                    <div>
                      <h4>Michael Chen</h4>
                      <p>Software Engineer at Microsoft</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;