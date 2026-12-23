
import React, { useState } from 'react';
import {
  Home, Search, PlusSquare, Radio,
  User, Heart, MessageCircle, Share2,
  Play, Music2, Bell
} from 'lucide-react';

const videos = [
  {
    id: 1,
    creator: 'VIDORA OFFICIAL',
    description: 'Bienvenue sur VIDORA 🚀 La nouvelle génération sociale !',
    music: 'Son original - VIDORA',
    color: 'linear-gradient(135deg,#5124a8,#090711)',
    likes: '12,5 K',
    comments: '845'
  },
  {
    id: 2,
    creator: 'CREATOR CI',
    description: 'Partage tes meilleurs moments avec le monde 🌍',
    music: 'Musique tendance',
    color: 'linear-gradient(135deg,#123b70,#090711)',
    likes: '8,2 K',
    comments: '320'
  }
];

export default function App() {
  const [page, setPage] = useState('Accueil');
  const [liked, setLiked] = useState({});
  const [activeVideo, setActiveVideo] = useState(0);

  const nav = [
    { name: 'Accueil', icon: Home },
    { name: 'Découvrir', icon: Search },
    { name: 'Créer', icon: PlusSquare },
    { name: 'LIVE', icon: Radio },
    { name: 'Profil', icon: User }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <h1>VIDORA<span>.</span></h1>
        <div className="header-actions">
          <button onClick={() => setPage('Notifications')}>
            <Bell />
          </button>
          <button onClick={() => setPage('Messages')}>
            <MessageCircle />
          </button>
        </div>
      </header>

      <main>
        {page === 'Accueil' && (
          <section className="feed">
            <div className="feed-heading">
              <span>Pour toi</span>
              <span>Abonnements</span>
            </div>

            {videos.map((video, index) => (
              <article
                className="video-card"
                key={video.id}
                style={{ background: video.color }}
                onClick={() => setActiveVideo(index)}
              >
                <div className="video-content">
                  <div className="play-circle">
                    <Play fill="white" />
                  </div>
                  <div className="video-info">
                    <strong>@{video.creator}</strong>
                    <p>{video.description}</p>
                    <small><Music2 size={14} /> {video.music}</small>
                  </div>
                </div>

                <div className="video-actions">
                  <button onClick={(e) => {
                    e.stopPropagation();
                    setLiked({ ...liked, [video.id]: !liked[video.id] });
                  }}>
                    <Heart fill={liked[video.id] ? 'red' : 'none'}
                      color={liked[video.id] ? 'red' : 'white'} />
                    <small>{video.likes}</small>
                  </button>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    setPage('Commentaires');
                  }}>
                    <MessageCircle />
                    <small>{video.comments}</small>
                  </button>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    if (navigator.share) {
                      navigator.share({
                        title: 'VIDORA',
                        text: video.description
                      });
                    }
                  }}>
                    <Share2 />
                    <small>Partager</small>
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {page !== 'Accueil' && (
          <section className="other-page">
            <h2>{page}</h2>
            <p>Bienvenue dans l'espace {page} de VIDORA.</p>
            <p>Cette fonctionnalité sera développée dans les prochaines étapes.</p>
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        {nav.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={page === name ? 'active' : ''}
            onClick={() => setPage(name)}
          >
            <Icon />
            <small>{name}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
