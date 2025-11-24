import React, { useState } from 'react';
import './Jobs.css';

function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('relevant');
  const [filters, setFilters] = useState({
    jobType: [],
    experienceLevel: [],
    remote: false
  });
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [appliedJobs, setAppliedJobs] = useState(new Set());

  const jobs = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "Google",
      location: "Mountain View, CA",
      type: "Full-time",
      remote: false,
      experience: "Mid-Senior level",
      salary: "$120k - $160k",
      posted: "2 days ago",
      logo: "https://via.placeholder.com/48x48/4285f4/ffffff?text=G",
      description: "We're looking for an experienced React developer to join our team building next-generation web applications. You'll work with cutting-edge technologies and collaborate with world-class engineers.",
      requirements: ["5+ years React experience", "TypeScript proficiency", "State management (Redux/Context)"],
      applicants: 47,
      easyApply: true
    },
    {
      id: 2,
      title: "Product Manager",
      company: "Microsoft",
      location: "Seattle, WA",
      type: "Full-time",
      remote: true,
      experience: "Mid-Senior level",
      salary: "$130k - $180k",
      posted: "1 week ago",
      logo: "https://via.placeholder.com/48x48/00bcf2/ffffff?text=M",
      description: "Lead product strategy and development for our cloud services division. Drive innovation and deliver products that impact millions of users worldwide.",
      requirements: ["3+ years PM experience", "Cloud platform knowledge", "Data-driven decision making"],
      applicants: 23,
      easyApply: true
    },
    {
      id: 3,
      title: "UX Designer",
      company: "Apple",
      location: "Cupertino, CA",
      type: "Full-time",
      remote: false,
      experience: "Associate",
      salary: "$90k - $120k",
      posted: "3 days ago",
      logo: "https://via.placeholder.com/48x48/000000/ffffff?text=A",
      description: "Design intuitive user experiences for our next-generation products. Join a team that's passionate about creating products that delight users.",
      requirements: ["2+ years UX design", "Figma/Sketch expertise", "User research experience"],
      applicants: 89,
      easyApply: false
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "Netflix",
      location: "Los Gatos, CA",
      type: "Full-time",
      remote: true,
      experience: "Mid-Senior level",
      salary: "$140k - $200k",
      posted: "5 days ago",
      logo: "https://via.placeholder.com/48x48/e50914/ffffff?text=N",
      description: "Analyze user behavior data to improve recommendation algorithms and enhance user experience. Work with petabyte-scale data to drive business decisions.",
      requirements: ["PhD in relevant field", "Python/R expertise", "Machine learning experience"],
      applicants: 156,
      easyApply: true
    },
    {
      id: 5,
      title: "Software Engineer Intern",
      company: "Facebook",
      location: "Menlo Park, CA",
      type: "Internship",
      remote: false,
      experience: "Entry level",
      salary: "$8k/month",
      posted: "1 day ago",
      logo: "https://via.placeholder.com/48x48/1877f2/ffffff?text=F",
      description: "Join our engineering team for a 12-week internship building products used by billions of people worldwide.",
      requirements: ["CS student", "Programming skills", "Problem-solving abilities"],
      applicants: 312,
      easyApply: true
    }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value) 
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  const handleEasyApply = (jobId) => {
    setAppliedJobs(prev => new Set([...prev, jobId]));
    // In real app, would open application modal
    alert('Application submitted successfully!');
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(location.toLowerCase());
    const matchesJobType = filters.jobType.length === 0 || filters.jobType.includes(job.type);
    const matchesExperience = filters.experienceLevel.length === 0 || filters.experienceLevel.includes(job.experience);
    const matchesRemote = !filters.remote || job.remote;
    
    return matchesSearch && matchesLocation && matchesJobType && matchesExperience && matchesRemote;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.posted) - new Date(a.posted);
      case 'salary-high':
        return parseInt(b.salary.replace(/[^0-9]/g, '')) - parseInt(a.salary.replace(/[^0-9]/g, ''));
      case 'salary-low':
        return parseInt(a.salary.replace(/[^0-9]/g, '')) - parseInt(b.salary.replace(/[^0-9]/g, ''));
      default:
        return 0; // Most relevant (default order)
    }
  });

  return (
    <div className="jobs">
      <div className="container">
        <div className="jobs__content">
          <div className="jobs__left">
            <div className="jobs__search">
              <h2>Find your next opportunity</h2>
              <div className="search__inputs">
                <div className="search__input">
                  <i className="fas fa-search"></i>
                  <input
                    type="text"
                    placeholder="Search for jobs"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="search__input">
                  <i className="fas fa-map-marker-alt"></i>
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <button className="search__btn">Search</button>
              </div>
            </div>

            <div className="jobs__filters">
              <h3>Filters</h3>
              <div className="filter__group">
                <h4>Job Type</h4>
                <label>
                  <input 
                    type="checkbox" 
                    checked={filters.jobType.includes('Full-time')}
                    onChange={() => handleFilterChange('jobType', 'Full-time')}
                  /> 
                  Full-time
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.jobType.includes('Part-time')}
                    onChange={() => handleFilterChange('jobType', 'Part-time')}
                  /> 
                  Part-time
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.jobType.includes('Contract')}
                    onChange={() => handleFilterChange('jobType', 'Contract')}
                  /> 
                  Contract
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.jobType.includes('Internship')}
                    onChange={() => handleFilterChange('jobType', 'Internship')}
                  /> 
                  Internship
                </label>
              </div>
              <div className="filter__group">
                <h4>Experience Level</h4>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.experienceLevel.includes('Entry level')}
                    onChange={() => handleFilterChange('experienceLevel', 'Entry level')}
                  /> 
                  Entry level
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.experienceLevel.includes('Associate')}
                    onChange={() => handleFilterChange('experienceLevel', 'Associate')}
                  /> 
                  Associate
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.experienceLevel.includes('Mid-Senior level')}
                    onChange={() => handleFilterChange('experienceLevel', 'Mid-Senior level')}
                  /> 
                  Mid-Senior level
                </label>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.experienceLevel.includes('Director')}
                    onChange={() => handleFilterChange('experienceLevel', 'Director')}
                  /> 
                  Director
                </label>
              </div>
              <div className="filter__group">
                <h4>Remote Work</h4>
                <label>
                  <input 
                    type="checkbox"
                    checked={filters.remote}
                    onChange={() => setFilters(prev => ({ ...prev, remote: !prev.remote }))}
                  /> 
                  Remote jobs only
                </label>
              </div>
            </div>
          </div>

          <div className="jobs__right">
            <div className="jobs__header">
              <h3>{sortedJobs.length} jobs found</h3>
              <select 
                className="sort__select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevant">Most relevant</option>
                <option value="recent">Most recent</option>
                <option value="salary-high">Salary: High to low</option>
                <option value="salary-low">Salary: Low to high</option>
              </select>
            </div>

            <div className="jobs__list">
              {sortedJobs.map((job) => (
                <div key={job.id} className={`job__card ${appliedJobs.has(job.id) ? 'applied' : ''}`}>
                  <div className="job__header">
                    <img src={job.logo} alt={job.company} />
                    <div className="job__info">
                      <h3>{job.title}</h3>
                      <h4>{job.company}</h4>
                      <p>
                        <i className="fas fa-map-marker-alt"></i>
                        {job.location} • {job.type}
                        {job.remote && <span className="remote__tag">Remote</span>}
                      </p>
                      <p className="job__salary">
                        <i className="fas fa-dollar-sign"></i>
                        {job.salary}
                      </p>
                      <span className="job__posted">{job.posted}</span>
                    </div>
                    <button 
                      className={`save__btn ${savedJobs.has(job.id) ? 'saved' : ''}`}
                      onClick={() => toggleSaveJob(job.id)}
                    >
                      <i className={`${savedJobs.has(job.id) ? 'fas' : 'far'} fa-bookmark`}></i>
                    </button>
                  </div>
                  <p className="job__description">{job.description}</p>
                  
                  {job.requirements && (
                    <div className="job__requirements">
                      <h5>Requirements:</h5>
                      <ul>
                        {job.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="job__footer">
                    <div className="job__stats">
                      <span className="job__applicants">{job.applicants} applicants</span>
                      <span className="job__experience">{job.experience}</span>
                    </div>
                    <div className="job__actions">
                      {appliedJobs.has(job.id) ? (
                        <button className="applied__btn" disabled>
                          <i className="fas fa-check"></i> Applied
                        </button>
                      ) : (
                        <>
                          {job.easyApply ? (
                            <button 
                              className="apply__btn easy__apply"
                              onClick={() => handleEasyApply(job.id)}
                            >
                              <i className="fas fa-bolt"></i> Easy Apply
                            </button>
                          ) : (
                            <button className="apply__btn">
                              Apply
                            </button>
                          )}
                        </>
                      )}
                      <button 
                        className={`save__text__btn ${savedJobs.has(job.id) ? 'saved' : ''}`}
                        onClick={() => toggleSaveJob(job.id)}
                      >
                        {savedJobs.has(job.id) ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Jobs;