import './App.css';

function App() {
  const cardData = [
    {
      title: 'LAKE',
      caption: 'Sunset whispers on still waters – where sky meets earth in perfect calm.',
      text: 'A serene lake at golden hour reflects the colorful sky like a mirror. In this peaceful moment, worries fade away, and nature reminds us to breathe deeply.',
      image: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&auto=format&fit=crop&q=80',
      link: 'https://en.wikipedia.org/wiki/Lake'
    },
    {
      title: 'TREE',
      caption: 'Sun rays dancing through ancient trees – life breathing in quiet harmony.',
      text: 'Deep in the forest, tall trees stand like silent guardians. Sunlight filters through the leaves, creating a magical path of light and shadow that invites you to walk slowly and listen to nature\'s gentle rhythm.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=80',
      link: 'https://en.wikipedia.org/wiki/Tree'
    },
    {
      title: 'HILL',
      caption: 'Majestic peaks rise above the clouds – touching the sky at dawn.',
      text: 'High in the hills, misty mountains glow in the soft light of sunrise. Standing tall and timeless, they remind us how small yet connected we are to the vast beauty of our planet.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
      link: 'https://en.wikipedia.org/wiki/Hill'
    },
  ];

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5 fw-bold" style={{ color: '#2c5e3f', fontFamily: 'Georgia, serif', letterSpacing: '2px' }}>
        MOTHER NATURE
      </h1>

      <div className="row row-cols-1 row-cols-md-3 g-4">
        {cardData.map((item, index) => (
          <div className="col" key={index}>
            <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
              <img
                src={item.image}
                className="card-img-top"
                alt={item.title}
                style={{ height: '220px', objectFit: 'cover' }}
              />

              {/* Caption under the image */}
              {item.caption && (
                <div
                  className="text-center p-3 text-white fw-light fst-italic"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
                    marginTop: '-60px',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {item.caption}
                </div>
              )}

              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title fw-bold text-success mb-3">{item.title}</h5>
                <p className="card-text flex-grow-1 text-muted">{item.text}</p>

                <a
                  href={item.link}
                  className="btn btn-primary mt-auto stretched-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
                    border: 'none',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Read more about this
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;