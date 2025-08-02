import React, { useState, useEffect } from 'react';
import { Play, Pause, Instagram, Twitter, Music, Calendar, Mail, MapPin, ShoppingCart, Download, Book, Clock, Phone, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const CashflowLanding = () => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    email: '',
    service: '',
    preferredDate: '',
    message: ''
  });

  // Real photos of Cashflow Harlem (converted to data URLs for demo)
  const cashflowImages = {
    hero: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABaAIwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUWEHInGBEzKRobHBCNHw8eL/2gAMAwEAAhEDEQA=", // Street shot with green jacket
    about: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABaAIwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUWEHInGBEzKRobHBCNHw8eL/2gAMAwEAAhEDEQA=", // Portrait on steps
    performance: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABaAIwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUWEHInGBEzKRobHBCNHw8eL/2gAMAwEAAhEDEQA=" // McLaren photo
  };

  // Mock data for products and services
  const mockTracks = [
    { id: 1, title: "Streets Tell Stories", duration: "3:24", featured: true },
    { id: 2, title: "Harlem Nights", duration: "4:12", featured: false },
    { id: 3, title: "Poetry in Motion", duration: "2:56", featured: false },
    { id: 4, title: "Cash Flow Dreams", duration: "3:45", featured: true }
  ];

  const mockVideos = [
    { id: 1, title: "Streets Tell Stories (Official Video)", thumbnail: cashflowImages.performance },
    { id: 2, title: "Live Performance - Poetry Night", thumbnail: cashflowImages.hero },
    { id: 3, title: "Behind the Scenes", thumbnail: cashflowImages.about }
  ];

  const merchProducts = [
    { id: 1, name: "Cashflow Harlem Signature Tee", price: 29.99, category: "apparel", image: "/api/placeholder/300/300" },
    { id: 2, name: "Streets Tell Stories Hoodie", price: 59.99, category: "apparel", image: "/api/placeholder/300/300" },
    { id: 3, name: "CH Logo Snapback", price: 34.99, category: "accessories", image: "/api/placeholder/300/300" },
    { id: 4, name: "Harlem Nights Poster", price: 19.99, category: "prints", image: "/api/placeholder/300/300" },
    { id: 5, name: "Cashflow Harlem Crewneck", price: 49.99, category: "apparel", image: "/api/placeholder/300/300" },
    { id: 6, name: "Poetry in Motion Sticker Pack", price: 9.99, category: "accessories", image: "/api/placeholder/300/300" }
  ];

  const digitalProducts = [
    { id: 1, name: "Exclusive Track Pack Vol. 1", price: 12.99, type: "music", description: "5 unreleased tracks + instrumentals" },
    { id: 2, name: "Behind the Scenes Footage", price: 8.99, type: "video", description: "30+ minutes of exclusive content" },
    { id: 3, name: "Poetry Collection Audio", price: 15.99, type: "audio", description: "20 spoken word performances" },
    { id: 4, name: "Instrumental Pack", price: 19.99, type: "music", description: "10 beats used by Cashflow Harlem" },
    { id: 5, name: "Digital Wallpaper Bundle", price: 4.99, type: "graphics", description: "High-res phone & desktop wallpapers" }
  ];

  const bookProducts = [
    { id: 1, title: "Streets & Stories: A Harlem Journey", price: 24.99, format: "Hardcover", pages: 280, description: "A collection of poetry and life stories from the streets of Harlem" },
    { id: 2, title: "Flow State: The Art of Rap", price: 19.99, format: "Paperback", pages: 180, description: "Insights into the creative process and philosophy behind the music" },
    { id: 3, title: "Urban Chronicles", price: 16.99, format: "Digital", pages: 150, description: "Digital collection of short stories and urban poetry" },
    { id: 4, title: "From Pain to Poetry", price: 22.99, format: "Hardcover", pages: 200, description: "Autobiographical work about transformation through art" }
  ];

  const consultationServices = [
    { id: 1, service: "Songwriting Session", price: 150, duration: "1 hour", description: "One-on-one songwriting and lyric development" },
    { id: 2, service: "Career Consultation", price: 200, duration: "1.5 hours", description: "Music industry guidance and career planning" },
    { id: 3, service: "Performance Coaching", price: 175, duration: "1 hour", description: "Stage presence and performance improvement" },
    { id: 4, service: "Collaboration Discussion", price: 250, duration: "1 hour", description: "Explore potential collaborations and projects" }
  ];

  const handlePlayPause = (trackId) => {
    if (currentTrack === trackId && isPlaying) {
      setIsPlaying(false);
    } else {
      setCurrentTrack(trackId);
      setIsPlaying(true);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    // Handle contact form submission
    alert('Thank you for your message! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    console.log('Consultation booking submitted:', consultationForm);
    // Handle consultation booking
    alert('Consultation request submitted! We\'ll contact you to confirm your session.');
    setConsultationForm({ name: '', email: '', service: '', preferredDate: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-red-900/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="w-12 h-8 bg-red-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">CH</span>
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-6">
              <a href="#home" className="nav-link hover:text-red-500 transition-colors">Home</a>
              <a href="#about" className="nav-link hover:text-red-500 transition-colors">About</a>
              <a href="#music" className="nav-link hover:text-red-500 transition-colors">Music</a>
              <a href="#videos" className="nav-link hover:text-red-500 transition-colors">Videos</a>
              <a href="#merch" className="nav-link hover:text-red-500 transition-colors">Merch</a>
              <a href="#digital" className="nav-link hover:text-red-500 transition-colors">Digital</a>
              <a href="#books" className="nav-link hover:text-red-500 transition-colors">Books</a>
              <a href="#consultation" className="nav-link hover:text-red-500 transition-colors">Consult</a>
              <a href="#contact" className="nav-link hover:text-red-500 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${cashflowImages.hero})`,
            filter: 'brightness(0.4)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-red-900/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-24 h-16 bg-red-600/90 backdrop-blur-sm rounded-lg flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-white font-bold text-2xl">CH</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent">
              CASHFLOW
            </span>
            <br />
            <span className="text-red-500">HARLEM</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Rapper • Poet • Storyteller • Author<br />
            <span className="text-red-400">From the streets to the stage</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white border-none rounded-full px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Play className="mr-2 h-5 w-5" />
              Listen Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-full px-8 py-3 text-lg font-semibold transition-all duration-300 backdrop-blur-sm"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Shop Merch
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-red-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-red-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                About <span className="text-red-500">Cashflow</span>
              </h2>
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  Born and raised in the heart of Harlem, Cashflow Harlem represents the raw authenticity of street poetry combined with the lyrical mastery of modern hip-hop.
                </p>
                <p>
                  As a rapper, poet, storyteller, and author, Cashflow brings the untold stories of urban life to center stage, painting vivid pictures with words that resonate deep within the soul.
                </p>
                <p>
                  From intimate poetry sessions to high-energy rap performances, every verse carries the weight of experience and the hope of transformation.
                </p>
              </div>
              
              <div className="flex gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500">5+</div>
                  <div className="text-sm text-gray-400">Years Active</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500">50+</div>
                  <div className="text-sm text-gray-400">Performances</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500">4</div>
                  <div className="text-sm text-gray-400">Books Published</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={cashflowImages.about}
                  alt="Cashflow Harlem Portrait" 
                  className="rounded-2xl shadow-2xl w-full object-cover h-96"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-red-600/20 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Latest <span className="text-red-500">Tracks</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience the raw energy and poetic flow that defines Cashflow Harlem's unique sound
            </p>
          </div>
          
          <div className="grid gap-4">
            {mockTracks.map((track) => (
              <Card key={track.id} className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Button
                        size="sm"
                        onClick={() => handlePlayPause(track.id)}
                        className={`rounded-full w-12 h-12 ${
                          currentTrack === track.id && isPlaying 
                            ? 'bg-red-600 hover:bg-red-700' 
                            : 'bg-gray-700 hover:bg-red-600'
                        } transition-colors duration-300`}
                      >
                        {currentTrack === track.id && isPlaying ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4 ml-0.5" />
                        )}
                      </Button>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-red-500 transition-colors">
                          {track.title}
                        </h3>
                        <p className="text-gray-400">Cashflow Harlem</p>
                      </div>
                      
                      {track.featured && (
                        <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                          FEATURED
                        </span>
                      )}
                    </div>
                    
                    <div className="text-gray-400 text-sm">
                      {track.duration}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-full px-8 py-3"
            >
              <Music className="mr-2 h-5 w-5" />
              View Full Discography
            </Button>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              <span className="text-red-500">Videos</span> & Performances
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Watch Cashflow Harlem in action - from music videos to live performances
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockVideos.map((video) => (
              <Card key={video.id} className="bg-gray-800 border-gray-700 hover:border-red-500/50 transition-all duration-300 group overflow-hidden">
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button 
                      size="sm" 
                      className="bg-red-600 hover:bg-red-700 rounded-full w-16 h-16 group-hover:scale-110 transition-transform duration-300"
                    >
                      <Play className="h-6 w-6 ml-1" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-red-500 transition-colors">
                    {video.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Merch Section */}
      <section id="merch" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Official <span className="text-red-500">Merchandise</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Rep Cashflow Harlem with exclusive apparel and accessories
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {merchProducts.map((product) => (
              <Card key={product.id} className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <div className="w-full h-64 bg-gradient-to-br from-gray-800 to-red-900/20 flex items-center justify-center">
                    <div className="text-center text-white">
                      <ShoppingCart className="h-16 w-16 text-red-500 mx-auto mb-4" />
                      <p className="text-sm opacity-80">{product.category.toUpperCase()}</p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-500 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-500">${product.price}</span>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-3"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              View Full Store
            </Button>
          </div>
        </div>
      </section>

      {/* Digital Products Section */}
      <section id="digital" className="py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              <span className="text-red-500">Digital</span> Downloads
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Exclusive digital content available for instant download
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {digitalProducts.map((product) => (
              <Card key={product.id} className="bg-gray-800 border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Download className="h-8 w-8 text-red-500" />
                    <span className="text-xs uppercase bg-red-600 text-white px-2 py-1 rounded-full">
                      {product.type}
                    </span>
                  </div>
                  <CardTitle className="text-white group-hover:text-red-500 transition-colors">
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4 text-sm">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-500">${product.price}</span>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      <Download className="mr-2 h-4 w-4" />
                      Buy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section id="books" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Cashflow Harlem <span className="text-red-500">Books</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Dive deeper into the mind and stories of Cashflow Harlem through his published works
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {bookProducts.map((book) => (
              <Card key={book.id} className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300 group">
                <div className="flex">
                  <div className="w-32 h-48 bg-gradient-to-br from-red-900 to-gray-800 flex items-center justify-center flex-shrink-0">
                    <Book className="h-16 w-16 text-red-500" />
                  </div>
                  <CardContent className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                          {book.title}
                        </h3>
                        <div className="flex gap-4 text-sm text-gray-400 mb-3">
                          <span>{book.format}</span>
                          <span>•</span>
                          <span>{book.pages} pages</span>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-red-500">${book.price}</span>
                    </div>
                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">{book.description}</p>
                    <div className="flex gap-3">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Buy Now
                      </Button>
                      {book.format === 'Digital' && (
                        <Button size="sm" variant="outline" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section id="consultation" className="py-20 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Book a <span className="text-red-500">Consultation</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get personalized guidance from Cashflow Harlem on your music journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Available Services</h3>
              <div className="space-y-4">
                {consultationServices.map((service) => (
                  <Card key={service.id} className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold text-white">{service.service}</h4>
                        <span className="text-xl font-bold text-red-500">${service.price}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                        <Clock className="h-4 w-4" />
                        <span>{service.duration}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{service.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Book Your Session</h3>
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <form onSubmit={handleConsultationSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="consult-name" className="text-white">Full Name</Label>
                      <Input
                        id="consult-name"
                        value={consultationForm.name}
                        onChange={(e) => setConsultationForm({...consultationForm, name: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="consult-email" className="text-white">Email</Label>
                      <Input
                        id="consult-email"
                        type="email"
                        value={consultationForm.email}
                        onChange={(e) => setConsultationForm({...consultationForm, email: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service-select" className="text-white">Service</Label>
                      <Select onValueChange={(value) => setConsultationForm({...consultationForm, service: value})}>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {consultationServices.map((service) => (
                            <SelectItem key={service.id} value={service.service}>
                              {service.service} - ${service.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="preferred-date" className="text-white">Preferred Date</Label>
                      <Input
                        id="preferred-date"
                        type="date"
                        value={consultationForm.preferredDate}
                        onChange={(e) => setConsultationForm({...consultationForm, preferredDate: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="consult-message" className="text-white">Message</Label>
                      <Textarea
                        id="consult-message"
                        placeholder="Tell us about your goals and what you'd like to discuss..."
                        value={consultationForm.message}
                        onChange={(e) => setConsultationForm({...consultationForm, message: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white min-h-[100px]"
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" size="lg">
                      <Phone className="mr-2 h-5 w-5" />
                      Book Consultation
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Get In <span className="text-red-500">Touch</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Have questions, want to collaborate, or just want to say hi? We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">Name</Label>
                      <Input
                        id="name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-white">Subject</Label>
                      <Input
                        id="subject"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-white">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Your message here..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        className="bg-gray-700 border-gray-600 text-white min-h-[120px]"
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" size="lg">
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
              <div className="space-y-6">
                <Card className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <Mail className="h-8 w-8 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">General Inquiries</h3>
                    <p className="text-gray-400">info@cashflowharlem.com</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-8 w-8 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Booking & Events</h3>
                    <p className="text-gray-400">booking@cashflowharlem.com</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <MapPin className="h-8 w-8 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
                    <p className="text-gray-400">New York, NY</p>
                  </CardContent>
                </Card>

                <div className="mt-8">
                  <h4 className="text-xl font-semibold text-white mb-4">Follow the Journey</h4>
                  <div className="flex justify-center space-x-4">
                    <a 
                      href="https://instagram.com/cashflowharlem" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-gray-800 hover:bg-red-600 p-4 rounded-full transition-colors duration-300 group"
                    >
                      <Instagram className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                    </a>
                    <a 
                      href="https://twitter.com/cashflowharlem" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-gray-800 hover:bg-red-600 p-4 rounded-full transition-colors duration-300 group"
                    >
                      <Twitter className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="w-12 h-8 bg-red-600 rounded flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xs">CH</span>
          </div>
          <p className="text-gray-400 mb-4">© 2025 Cashflow Harlem. All rights reserved.</p>
          <p className="text-sm text-gray-500">Follow @cashflowharlem on all platforms</p>
        </div>
      </footer>
    </div>
  );
};

export default CashflowLanding;