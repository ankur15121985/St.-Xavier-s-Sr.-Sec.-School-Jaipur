import React from 'react';
import { motion } from 'motion/react';
import Layout from '../components/layout/Layout';
import { AppData } from '../types';

interface GoverningMember {
  sno: number;
  name: string;
  designation: string;
  type: 'Management' | 'Representative';
}

const GoverningMembersPage = ({ data }: { data: AppData }) => {
  const members: GoverningMember[] = [
    // Institutional Management & Office Bearers
    { sno: 1, name: 'Fr. M. Arockiam, S.J.', designation: 'Manager & Secretary', type: 'Management' },
    { sno: 2, name: 'Fr. Xavier Jesu Ignatius, S.J.', designation: 'Treasurer', type: 'Management' },
    { sno: 3, name: 'Fr. Arokya Swamy, S.J.', designation: 'Member - JXEA', type: 'Management' },
    { sno: 4, name: 'Fr. Sangeeth Raj, S.J.', designation: 'Member - JXEA', type: 'Management' },
    { sno: 5, name: 'Fr. Madalaimuthu Anthoniappan, S.J.', designation: 'Member - JXEA', type: 'Management' },
    { sno: 6, name: 'Fr. Chinnapparaj Arokiasamy, S.J.', designation: 'Member - JXEA', type: 'Management' },
    { sno: 7, name: 'Sr. Ruth, SCJM', designation: 'Member – Coordinator (Jr. school)', type: 'Management' },

    // Representatives
    { sno: 8, name: 'Sr. Cynthia', designation: 'Member - Educationist', type: 'Representative' },
    { sno: 9, name: 'Mr. Dinesh Yadav', designation: 'Member - Legal Advisor', type: 'Representative' },
    { sno: 10, name: 'Mr. Ramakrishnan', designation: 'Member - Alumni Representative', type: 'Representative' },
    { sno: 11, name: 'Mr. Alex Thomas', designation: 'Member - Staff Representative', type: 'Representative' },
    { sno: 12, name: 'Mrs. Kshama Sharma', designation: 'Member - Staff Representative', type: 'Representative' },
    { sno: 13, name: 'Mr. Sumit Agarwal', designation: 'Member - Parent Representative', type: 'Representative' },
    { sno: 14, name: 'Dr. Dheeraj Gupta', designation: 'Member - Parent Representative', type: 'Representative' },
    { sno: 15, name: 'Mr. Rajiv Jain', designation: 'Member - Parent Representative', type: 'Representative' },
  ];

  return (
    <Layout data={data}>
      <div className="bg-school-paper min-h-screen">
        {/* Header Section */}
        <section className="py-20 bg-school-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          </div>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-block px-5 py-1.5 bg-school-gold/15 border border-school-gold/30 rounded-full text-school-gold text-[10px] font-black uppercase tracking-[0.25em] mb-6">
                Managing Committee Members : 2026-2027
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-black text-white tracking-tighter mb-6 italic">School Governing <br /> <span className="text-school-gold not-italic uppercase text-3xl md:text-4xl tracking-[0.3em]">Members</span></h1>
              <p className="text-white/50 text-xl font-light max-w-2xl mx-auto italic">St. Xavier&apos;s Senior Secondary School, C-Scheme, Jaipur – 302 001</p>
            </motion.div>
          </div>
        </section>

        {/* Members Grid */}
        <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
          
          {/* Management Collective */}
          <div className="mb-24">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl font-serif font-black text-school-ink underline decoration-school-gold decoration-4 underline-offset-8">Institutional Management</h2>
              <div className="flex-1 h-px bg-school-ink/10"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {members.filter(m => m.type === 'Management').map((member, idx) => (
                <motion.div
                  key={member.sno}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-surface p-8 rounded-[40px] border border-school-ink/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-16 h-16 bg-school-navy rounded-2xl flex items-center justify-center text-school-gold mb-8 group-hover:scale-110 transition-transform">
                      <span className="font-serif font-black text-xl italic">{String(member.sno).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-lg font-serif font-black text-school-ink mb-3 leading-snug uppercase">{member.name}</h3>
                  </div>
                  <div className="pt-4 border-t border-school-ink/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-school-ink/30 mb-1">Designation</p>
                    <p className="text-xs font-black uppercase tracking-wider text-school-gold">{member.designation}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Representatives Council */}
          <div>
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl font-serif font-black text-school-ink underline decoration-school-gold decoration-4 underline-offset-8">Strategic Representatives</h2>
              <div className="flex-1 h-px bg-school-ink/10"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {members.filter(m => m.type === 'Representative').map((member, idx) => (
                <motion.div
                  key={member.sno}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-school-paper p-8 rounded-[40px] border border-school-ink/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-block px-4 py-1.5 bg-school-gold/10 rounded-full text-[9px] font-black uppercase tracking-widest text-school-gold mb-6">
                      No. {String(member.sno).padStart(2, '0')}
                    </div>
                    <h3 className="text-lg font-serif font-black text-school-ink mb-4 group-hover:text-school-gold transition-colors">{member.name}</h3>
                  </div>
                  <div className="pt-4 border-t border-school-ink/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-school-ink/30 mb-1">Designation</p>
                    <p className="text-xs text-school-ink/70 font-semibold">{member.designation}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </section>
      </div>
    </Layout>
  );
};

export default GoverningMembersPage;
