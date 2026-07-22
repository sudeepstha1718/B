import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  Briefcase, 
  Check, 
  Copy, 
  Edit3, 
  ExternalLink, 
  Sparkles, 
  User, 
  X, 
  RotateCcw,
  Code2,
  Palette,
  Heart
} from 'lucide-react';

interface Profile {
  name: string;
  role: string;
  location: string;
  status: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  avatarUrl: string;
  skills: string[];
  stats: { label: string; value: string }[];
}

const DEFAULT_PROFILE: Profile = {
  name: 'Alex Rivera',
  role: 'Frontend Developer & UI Designer',
  location: 'San Francisco, CA',
  status: 'Available for opportunities',
  bio: 'Passionate about building thoughtful, intuitive web experiences with high precision and clean aesthetics. Specializing in modern JavaScript frameworks, design systems, and responsive interface architecture.',
  email: 'alex.rivera@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Next.js', 'Figma', 'Node.js', 'Motion'],
  stats: [
    { label: 'Years Exp.', value: '5+' },
    { label: 'Projects Built', value: '40+' },
    { label: 'Client Satisfaction', value: '100%' }
  ]
};

export default function App() {
  const [profile, setProfile] = useState<Profile>(() => {
    const saved = localStorage.getItem('about_me_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore fallback */ }
    }
    return DEFAULT_PROFILE;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Profile>(profile);
  const [copied, setCopied] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const saveProfile = (updated: Profile) => {
    setProfile(updated);
    localStorage.setItem('about_me_profile', JSON.stringify(updated));
    setIsEditing(false);
  };

  const resetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    setEditForm(DEFAULT_PROFILE);
    localStorage.removeItem('about_me_profile');
    setIsEditing(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !editForm.skills.includes(newSkill.trim())) {
      setEditForm({
        ...editForm,
        skills: [...editForm.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setEditForm({
      ...editForm,
      skills: editForm.skills.filter(s => s !== skillToRemove)
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center items-center p-4 sm:p-6 md:p-12">
      {/* Background Decorative Ambient Lights */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10 w-full max-w-2xl">
        {/* Top Control Bar */}
        <div className="flex justify-between items-center mb-6 px-1">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Personal Profile</span>
          </div>
          <button
            id="toggle-edit-profile-btn"
            onClick={() => {
              setEditForm(profile);
              setIsEditing(!isEditing);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 rounded-lg transition-all shadow-sm cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
            <span>{isEditing ? 'Cancel Editing' : 'Customize Profile'}</span>
          </button>
        </div>

        {/* Profile Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800/80 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
        >
          {/* Card Header Banner */}
          <div className="h-32 sm:h-40 bg-gradient-to-r from-indigo-900/50 via-zinc-900 to-violet-900/40 relative border-b border-zinc-800/50">
            <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
          </div>

          {/* Main Card Content */}
          <div className="px-6 sm:px-8 pb-8 pt-0 relative">
            {/* Avatar & Availability */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-6">
              <div className="relative inline-block">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-zinc-900 bg-zinc-800 shadow-xl"
                  onError={(e) => {
                    // Fallback avatar if image fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-indigo-950 border-4 border-zinc-900 flex items-center justify-center text-indigo-300 font-bold text-2xl hidden">
                  {profile.name.substring(0, 2).toUpperCase()}
                </div>
                
                {/* Status Dot */}
                <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-900 shadow-md" title={profile.status}>
                  <div className="w-full h-full rounded-full bg-emerald-400 animate-ping opacity-75"></div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{profile.status}</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {profile.name}
                </h1>
                <p className="text-indigo-400 font-medium text-sm sm:text-base mt-0.5">
                  {profile.role}
                </p>
                
                <div className="flex items-center gap-2 text-zinc-400 text-xs sm:text-sm mt-2">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{profile.location}</span>
                </div>
              </div>

              {/* Bio Section */}
              <div className="pt-2 border-t border-zinc-800/60">
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {profile.bio}
                </p>
              </div>

              {/* Quick Stats Grid */}
              {profile.stats && profile.stats.length > 0 && (
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {profile.stats.map((stat, i) => (
                    <div key={i} className="bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-3 text-center">
                      <div className="text-lg sm:text-xl font-bold text-zinc-100">{stat.value}</div>
                      <div className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills Tags */}
              <div className="pt-2">
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Skills & Core Focus</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-zinc-800/80 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact & Social Links */}
              <div className="pt-4 border-t border-zinc-800/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Email Action */}
                <button
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.99] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      <span>{profile.email}</span>
                      <Copy className="w-3.5 h-3.5 opacity-60 ml-auto" />
                    </>
                  )}
                </button>

                {/* Social Buttons */}
                <div className="flex items-center justify-center gap-2">
                  {profile.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700/50 transition-colors"
                      title="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700/50 transition-colors"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {profile.twitter && (
                    <a
                      href={profile.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700/50 transition-colors"
                      title="Twitter / X"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Customization Drawer / Form Modal */}
        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-indigo-400" />
                  Customize About Me Page
                </h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Role / Headline</label>
                    <input
                      type="text"
                      value={editForm.role}
                      onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Location</label>
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Status Badge</label>
                    <input
                      type="text"
                      value={editForm.status}
                      onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Short Bio</label>
                  <textarea
                    rows={3}
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Avatar Image URL</label>
                  <input
                    type="text"
                    value={editForm.avatarUrl}
                    onChange={(e) => setEditForm({ ...editForm, avatarUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Skills</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add a new skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                      className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {editForm.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-zinc-800 text-zinc-300"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-red-400 ml-1 cursor-pointer"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={resetProfile}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Defaults
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg font-medium cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => saveProfile(editForm)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-zinc-600 flex items-center justify-center gap-1">
          <span>Crafted with care</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" />
        </footer>
      </main>
    </div>
  );
}

