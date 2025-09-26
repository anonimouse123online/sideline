import React, { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, Filter, Briefcase, Users, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import './FindWork.css';

const FindWork = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // TODO: ADD STATE FOR BACKEND INTEGRATION
  // const [jobs, setJobs] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(null);
  // const [currentPage, setCurrentPage] = useState(1);
  // const [hasMore, setHasMore] = useState(true);

  // TODO: BACKEND INTEGRATION - Replace with API call to fetch jobs
  // Example: useEffect(() => { fetchJobsFromAPI(); }, []);
  // Mock job data - REMOVE when connecting to backend
  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'TechStart Inc.',
      location: 'Remote',
      type: 'Full-time',
      salary: '$60,000 - $80,000',
      category: 'Technology',
      description: 'Looking for a skilled frontend developer to join our dynamic team. Experience with React and modern web technologies required.',
      postedTime: '2 days ago',
      rating: 4.8,
      reviews: 124,
      logo: '🚀'
    },
    {
      id: 2,
      title: 'Graphic Designer',
      company: 'Creative Studio',
      location: 'New York, NY',
      type: 'Part-time',
      salary: '$25 - $35/hour',
      category: 'Design',
      description: 'Creative graphic designer needed for various client projects. Strong portfolio in branding and digital design required.',
      postedTime: '1 day ago',
      rating: 4.6,
      reviews: 89,
      logo: '🎨'
    },
    {
      id: 3,
      title: 'Content Writer',
      company: 'Digital Marketing Co.',
      location: 'Los Angeles, CA',
      type: 'Contract',
      salary: '$30 - $50/hour',
      category: 'Writing',
      description: 'Experienced content writer for blog posts, social media, and marketing materials. SEO knowledge preferred.',
      postedTime: '3 days ago',
      rating: 4.7,
      reviews: 67,
      logo: '✍️'
    },
    {
      id: 4,
      title: 'Virtual Assistant',
      company: 'Busy Entrepreneur',
      location: 'Remote',
      type: 'Part-time',
      salary: '$15 - $20/hour',
      category: 'Administrative',
      description: 'Organized virtual assistant needed for email management, scheduling, and basic administrative tasks.',
      postedTime: '1 week ago',
      rating: 4.5,
      reviews: 45,
      logo: '📋'
    },
    {
      id: 5,
      title: 'Social Media Manager',
      company: 'Fashion Brand',
      location: 'Miami, FL',
      type: 'Full-time',
      salary: '$40,000 - $55,000',
      category: 'Marketing',
      description: 'Dynamic social media manager to grow our online presence across all platforms. Content creation and strategy experience required.',
      postedTime: '4 days ago',
      rating: 4.9,
      reviews: 156,
      logo: '📱'
    },
    {
      id: 6,
      title: 'Web Developer',
      company: 'E-commerce Startup',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$70,000 - $90,000',
      category: 'Technology',
      description: 'Full-stack web developer for e-commerce platform. Experience with modern frameworks and database management needed.',
      postedTime: '5 days ago',
      rating: 4.4,
      reviews: 78,
      logo: '💻'
    }
  ];

  const categories = ['All', 'Technology', 'Design', 'Writing', 'Marketing', 'Administrative'];

  // TODO: SEARCH & FILTER LOGIC - Move to custom hook or utils
  // This logic can be optimized with debouncing for API calls
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesCategory = !categoryFilter || categoryFilter === 'All' || job.category === categoryFilter;
    
    return matchesSearch && matchesLocation && matchesCategory;
  });

 return (
  <div className="findwork-container">
    <Navbar />
    
    {/* Hero Section */}
    <div className="hero-section">
      <h1 className="hero-title">
        Find Your Perfect <span className="hero-accent">Sideline</span>
      </h1>
      <p className="hero-subtitle">
        Discover opportunities that fit your lifestyle and skills
      </p>
    </div>

    {/* Results Section */}
    <div className="results-section">
      <div className="results-header">
        <h2 className="results-title">
          {filteredJobs.length} jobs found
        </h2>
        <div className="results-subtitle">
          Showing results for "{searchTerm || 'all jobs'}"
        </div>
      </div>

      {/* Job Listings */}
      <div className="job-listings">
        {filteredJobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-content">
              <div className="job-header">
                <div className="company-logo">
                  {job.logo}
                </div>
                
                <div className="job-details">
                  <div className="job-main">
                    <div className="job-info">
                      <h3 className="job-title">
                        {job.title}
                      </h3>
                      <div className="company-info">
                        <Briefcase className="company-icon" />
                        <span className="company-name">{job.company}</span>
                        <span className="separator">•</span>
                        <div className="rating">
                          <Star className="rating-star" />
                          <span className="rating-value">{job.rating}</span>
                          <span className="rating-reviews">({job.reviews})</span>
                        </div>
                      </div>
                      
                      <div className="job-meta">
                        <div className="meta-item">
                          <MapPin className="meta-icon" />
                          <span>{job.location}</span>
                        </div>
                        <div className="meta-item">
                          <Clock className="meta-icon" />
                          <span>{job.type}</span>
                        </div>
                        <div className="meta-item">
                          <DollarSign className="meta-icon" />
                          <span>{job.salary}</span>
                        </div>
                      </div>
                      
                      <p className="job-description">
                        {job.description}
                      </p>
                      
                      <div className="job-footer">
                        <div className="job-tags">
                          <span className={`category-badge category-${job.category.toLowerCase()}`}>
                            {job.category}
                          </span>
                          <span className="posted-time">
                            Posted {job.postedTime}
                          </span>
                        </div>
                        
                        <button className="apply-btn">
                          {/* TODO: JOB APPLICATION LOGIC - Add onClick handler */}
                          {/* onClick={() => handleJobApplication(job.id)} */}
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="load-more-section">
        <button className="load-more-btn">
          {/* TODO: PAGINATION LOGIC - Add onClick handler for loading more jobs */}
          {/* onClick={() => loadMoreJobs()} */}
          Load More Jobs
        </button>
      </div>
    </div>
  </div>
);
};

export default FindWork;