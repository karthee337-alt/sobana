import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import UserCard from './UserCard';
import { FaUsersViewfinder } from "react-icons/fa6";
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import LoadingSpinner from './LoadingSpinner';
import '../styles/Users.css';

const Users = () => {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 3;

  const searchInputRef = useRef(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setCurrentPage(1); // reset page on search
  }, []);

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;

    return users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase().trim())
    );
  }, [users, search]);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="users">

      <div className="users-header">
        <h1>Users Directory</h1>
        <p>Browse all registered users</p>
      </div>

      <SearchBar
        ref={searchInputRef}
        value={search}
        onChange={handleSearch}
        placeholder="Search users by name..."
      />
    
      {filteredUsers.length === 0 ? (
        <div className="no-data">
          <div className="no-data-icon">🔍</div>
          <h3>No users found</h3>
          <p>Try searching with a different name</p>
        </div>
      ) : (
        <>
          <div className="users-stats">
            Found {filteredUsers.length} user
            {filteredUsers.length !== 1 ? 's' : ''}
          </div>

          <div className="users-grid">
            {currentUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>

          {/* Pagination Component */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            nextPage={nextPage}
            prevPage={prevPage}
          />
        </>
      )}

    </div>
  );
};

export default Users;