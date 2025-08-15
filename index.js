const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'educourse'
});


app.get('/enrollments', (req, res) => {
    const sql = `
        SELECT e.enrollment_id, u.name AS student, c.title AS course
        FROM enrollments e
        JOIN users u ON e.user_id = u.user_id
        JOIN courses c ON e.course_id = c.course_id
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/enrollments', (req, res) => {
    const { user_id, course_id } = req.body;

    if (!user_id || !course_id) {
        return res.status(400).json({ error: 'user_id and course_id are required' });
    }

    db.query(
        'INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)',
        [user_id, course_id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to add enrollment' });
            }
            res.json({ message: 'Enrollment added', enrollment_id: result.insertId });
        }
    );
});

app.put('/enrollments/:id', (req, res) => {
    const { id } = req.params;
    const { user_id, course_id } = req.body;

    if (!user_id || !course_id) {
        return res.status(400).json({ error: 'user_id and course_id are required' });
    }

    db.query(
        'UPDATE enrollments SET user_id = ?, course_id = ? WHERE enrollment_id = ?',
        [user_id, course_id, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to update enrollment' });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Enrollment not found' });
            }

            res.json({ message: 'Enrollment updated' });
        }
    );
});

app.delete('/enrollments/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM enrollments WHERE enrollment_id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to delete enrollment' });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Enrollment not found' });
            }

            res.json({ message: 'Enrollment deleted' });
        }
    );
});

app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to fetch users' });
        }
        res.json(results);
    });
});

app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    db.query(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        [name, email],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to add user' });
            }
            res.json({ message: 'User added', user_id: result.insertId });
        }
    );
});

app.put('/users/:id', (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    db.query(
        'UPDATE users SET name = ?, email = ? WHERE user_id = ?',
        [name, email, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to update user' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ message: 'User updated' });
        }
    );
});

app.delete('/users/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM users WHERE user_id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to delete user' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ message: 'User deleted' });
        }
    );
});


app.get('/courses', (req, res) => {
    db.query('SELECT * FROM courses', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});


app.post('/courses', (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    db.query('INSERT INTO courses (title) VALUES (?)', [title], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Course added', course_id: result.insertId });
    });
});

app.put('/courses/:id', (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    db.query('UPDATE courses SET title = ? WHERE course_id = ?', [title, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
        res.json({ message: 'Course updated' });
    });
});


app.delete('/courses/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM courses WHERE course_id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Course not found' });
        res.json({ message: 'Course deleted' });
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
