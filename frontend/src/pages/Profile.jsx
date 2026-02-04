import React from 'react';
import { useSelector } from 'react-redux';
import { useProfile } from '../context/ProfileContext';

const Profile = () => {
  const auth = useSelector(s => s.auth);
  const { profile, setProfile } = useProfile();
  const [edit, setEdit] = React.useState(false);
  const [form, setForm] = React.useState({
    name: profile.name || auth.user.name || '',
    email: profile.email || auth.user.email || '',
    phone: profile.phone || '',
    address: profile.address || ''
  });

  if (!auth.user) return <div style={{padding:32,textAlign:'center'}}>Please login to see your profile.</div>;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = e => {
    e.preventDefault();
    setProfile(form);
    setEdit(false);
  };

  return (
    <div className="main-content" style={{maxWidth:480,margin:'0 auto'}}>
      <h2 style={{fontWeight:700,marginBottom:24}}>Profile</h2>
      {edit ? (
        <form onSubmit={handleSave}>
          <div style={{marginBottom:16}}>
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ccc'}} required />
          </div>
          <div style={{marginBottom:16}}>
            <label>Email</label>
            <input name="email" value={form.email} onChange={handleChange} style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ccc'}} required />
          </div>
          <div style={{marginBottom:16}}>
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ccc'}} placeholder="Optional" />
          </div>
          <div style={{marginBottom:16}}>
            <label>Address</label>
            <textarea name="address" value={form.address} onChange={handleChange} style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ccc'}} placeholder="Optional" />
          </div>
          <button className="button" type="submit" style={{marginRight:8}}>Save</button>
          <button className="button" type="button" onClick={()=>setEdit(false)}>Cancel</button>
        </form>
      ) : (
        <div>
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Phone:</strong> {form.phone || <span style={{color:'#888'}}>Not set</span>}</p>
          <p><strong>Address:</strong> {form.address || <span style={{color:'#888'}}>Not set</span>}</p>
          <button className="button" onClick={()=>setEdit(true)} style={{marginTop:16}}>Edit Profile</button>
        </div>
      )}
    </div>
  );
};

export default Profile;
