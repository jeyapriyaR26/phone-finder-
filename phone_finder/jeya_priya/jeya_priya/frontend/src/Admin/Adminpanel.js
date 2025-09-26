// src/components/AdminPanel.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';

// Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background-color: #f7f9fc;
  min-height: 100vh;
`;

const Title = styled.h2`
  color: #333;
  margin-bottom: 1.5rem;
`;

const Table = styled.table`
  width: 100%;
  max-width: 800px;
  border-collapse: collapse;
  background: white;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
`;

const TableHeader = styled.th`
  background-color: #007bff;
  color: white;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f2f2f2;
  }
`;

const TableCell = styled.td`
  padding: 0.75rem 1rem;
  text-align: left;
  color: #555;
`;

function AdminPanel() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/logs');
        setLogs(res.data);
        console.log(res.data);
      } catch (error) {
        console.error('Failed to fetch logs', error);
      }
    };
    fetchLogs();
  }, []);

  return (
    <Container>
      <Title>Admin Panel - User Login Logs</Title>
      <Table>
        <thead>
          <tr>
            <TableHeader>Name</TableHeader>
            <TableHeader>Timestamp</TableHeader>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <TableRow key={log._id}>
              {/* Access log.userId.username to get the nested username */}
              <TableCell>{log.userId.username}</TableCell>
              <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default AdminPanel;
