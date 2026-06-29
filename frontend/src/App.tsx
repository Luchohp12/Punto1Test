import { FormEvent, useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { LoginResponse, Program, University } from './types';

const defaultEmail = 'director@edumanager.com';
const defaultPassword = 'Admin123!';

function App() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [token, setToken] = useState(() => localStorage.getItem('edumanager_token') ?? '');
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    name: '',
    universityId: '',
    durationMonths: '12',
    cost: '0',
  });

  const isAuthenticated = useMemo(() => token.length > 0, [token]);

  async function loadData() {
    const [programsResponse, universitiesResponse] = await Promise.all([
      api.get<Program[]>('/programs'),
      api.get<University[]>('/universities'),
    ]);

    setPrograms(programsResponse.data);
    setUniversities(universitiesResponse.data);

    if (!form.universityId && universitiesResponse.data.length > 0) {
      setForm((current) => ({ ...current, universityId: universitiesResponse.data[0].id }));
    }
  }

  useEffect(() => {
    loadData().catch(() => setMessage('No fue posible cargar la información.'));
  }, []);

  async function login() {
    const response = await api.post<LoginResponse>('/auth/login', {
      email: defaultEmail,
      password: defaultPassword,
    });

    localStorage.setItem('edumanager_token', response.data.accessToken);
    setToken(response.data.accessToken);
    setMessage(`Sesión iniciada como ${response.data.user.fullName}`);
  }

  async function createProgram(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await api.post(
      '/programs',
      {
        name: form.name,
        universityId: form.universityId,
        durationMonths: Number(form.durationMonths),
        cost: Number(form.cost),
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );

    setMessage('Programa creado correctamente.');
    setForm((current) => ({ ...current, name: '', durationMonths: '12', cost: '0' }));
    await loadData();
  }

  function logout() {
    localStorage.removeItem('edumanager_token');
    setToken('');
    setMessage('Sesión cerrada.');
  }

  return (
    <main className="page">
      <header className="header">
        <div>
          <p className="eyebrow">Prueba técnica senior</p>
          <h1>EduManager</h1>
          <p>Gestión básica de universidades, programas y usuarios.</p>
        </div>
        <div className="actions">
          {isAuthenticated ? (
            <button type="button" onClick={logout}>Cerrar sesión</button>
          ) : (
            <button type="button" onClick={login}>Login demo</button>
          )}
        </div>
      </header>

      {message && <section className="message">{message}</section>}

      <section className="card">
        <h2>Crear programa</h2>
        <p className="hint">Este endpoint está protegido con JWT.</p>

        <form onSubmit={createProgram} className="form">
          <label>
            Nombre
            <input
              required
              minLength={3}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Ej. Ingeniería de Software"
            />
          </label>

          <label>
            Universidad
            <select
              required
              value={form.universityId}
              onChange={(event) => setForm({ ...form, universityId: event.target.value })}
            >
              {universities.map((university) => (
                <option key={university.id} value={university.id}>{university.name}</option>
              ))}
            </select>
          </label>

          <label>
            Duración meses
            <input
              required
              type="number"
              min="1"
              value={form.durationMonths}
              onChange={(event) => setForm({ ...form, durationMonths: event.target.value })}
            />
          </label>

          <label>
            Costo
            <input
              required
              type="number"
              min="0"
              value={form.cost}
              onChange={(event) => setForm({ ...form, cost: event.target.value })}
            />
          </label>

          <button type="submit" disabled={!isAuthenticated}>Crear programa</button>
        </form>
      </section>

      <section className="card">
        <h2>Programas</h2>
        <div className="tableWrapper">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Universidad</th>
                <th>Duración</th>
                <th>Costo</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((program) => (
                <tr key={program.id}>
                  <td>{program.name}</td>
                  <td>{program.university.name}</td>
                  <td>{program.durationMonths} meses</td>
                  <td>{Number(program.cost).toLocaleString('es-CO')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App;
