import { useState } from "react";
import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredJobs = jobs
    .filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesLocation =
        locationFilter === "All" || job.location === locationFilter;

      const matchesType =
        typeFilter === "All" || job.type === typeFilter;

      return matchesSearch && matchesLocation && matchesType;
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="container">
      <h1 className="title">Job Board</h1>

      <input
        type="text"
        placeholder="Search by job title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <select
        value={locationFilter}
        onChange={(e) => setLocationFilter(e.target.value)}
        className="filter-select"
      >
        <option value="All">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="On-site">On-site</option>
      </select>

      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="filter-select"
      >
        <option value="All">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <p className="no-results">No jobs found</p>
        )}
      </div>
    </div>
  );
}

export default App;
