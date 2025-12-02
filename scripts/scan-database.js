// Database Scanner Script
// This script will scan and report on all database tables and data

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function scanDatabase() {
  console.log('='.repeat(80));
  console.log('CTF PLATFORM - DATABASE SCAN REPORT');
  console.log('='.repeat(80));
  console.log('\n');

  try {
    // 1. Users
    console.log('📊 USERS TABLE');
    console.log('-'.repeat(80));
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (usersError) {
      console.log('❌ Error:', usersError.message);
    } else {
      console.log(`Total Users: ${users?.length || 0}`);
      const admins = users?.filter(u => u.role === 'admin') || [];
      console.log(`Admin Users: ${admins.length}`);
      console.log(`Regular Users: ${(users?.length || 0) - admins.length}`);
      
      if (users && users.length > 0) {
        console.log('\nUser Details:');
        users.forEach((user, i) => {
          console.log(`  ${i + 1}. ${user.username} (${user.email}) - Role: ${user.role} - Created: ${new Date(user.created_at).toLocaleString()}`);
        });
      }
    }
    console.log('\n');

    // 2. Profiles
    console.log('👤 PROFILES TABLE');
    console.log('-'.repeat(80));
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*')
      .order('total_points', { ascending: false });
    
    if (profilesError) {
      console.log('❌ Error:', profilesError.message);
    } else {
      console.log(`Total Profiles: ${profiles?.length || 0}`);
      if (profiles && profiles.length > 0) {
        console.log('\nTop 5 Users by Points:');
        profiles.slice(0, 5).forEach((profile, i) => {
          console.log(`  ${i + 1}. ${profile.username} - ${profile.total_points} pts - Solved: ${profile.challenges_solved}`);
        });
      }
    }
    console.log('\n');

    // 3. Teams
    console.log('👥 TEAMS TABLE');
    console.log('-'.repeat(80));
    const { data: teams, error: teamsError } = await supabase
      .from('teams')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (teamsError) {
      console.log('❌ Error:', teamsError.message);
    } else {
      console.log(`Total Teams: ${teams?.length || 0}`);
      const activeTeams = teams?.filter(t => t.is_active) || [];
      console.log(`Active Teams: ${activeTeams.length}`);
      
      if (teams && teams.length > 0) {
        console.log('\nTeam Details:');
        teams.forEach((team, i) => {
          console.log(`  ${i + 1}. ${team.name} - Invite Code: ${team.invite_code} - Max Members: ${team.max_members}`);
        });
      }
    }
    console.log('\n');

    // 4. Challenges
    console.log('🚩 CHALLENGES TABLE');
    console.log('-'.repeat(80));
    const { data: challenges, error: challengesError } = await supabase
      .from('challenges')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (challengesError) {
      console.log('❌ Error:', challengesError.message);
    } else {
      console.log(`Total Challenges: ${challenges?.length || 0}`);
      const activeChallenges = challenges?.filter(c => c.is_active) || [];
      console.log(`Active Challenges: ${activeChallenges.length}`);
      console.log(`Inactive Challenges: ${(challenges?.length || 0) - activeChallenges.length}`);
      
      if (challenges && challenges.length > 0) {
        const categories = {};
        const difficulties = {};
        let totalPoints = 0;
        
        challenges.forEach(c => {
          categories[c.category] = (categories[c.category] || 0) + 1;
          difficulties[c.difficulty] = (difficulties[c.difficulty] || 0) + 1;
          totalPoints += c.points;
        });
        
        console.log('\nBy Category:');
        Object.entries(categories).forEach(([cat, count]) => {
          console.log(`  ${cat}: ${count} challenge${count > 1 ? 's' : ''}`);
        });
        
        console.log('\nBy Difficulty:');
        Object.entries(difficulties).forEach(([diff, count]) => {
          console.log(`  ${diff}: ${count} challenge${count > 1 ? 's' : ''}`);
        });
        
        console.log(`\nTotal Points Available: ${totalPoints}`);
        
        console.log('\nChallenge List:');
        challenges.slice(0, 10).forEach((c, i) => {
          const status = c.is_active ? '✅' : '❌';
          console.log(`  ${i + 1}. ${status} ${c.title} [${c.category}/${c.difficulty}] - ${c.points}pts`);
        });
        
        if (challenges.length > 10) {
          console.log(`  ... and ${challenges.length - 10} more`);
        }
      }
    }
    console.log('\n');

    // 5. Submissions
    console.log('📝 SUBMISSIONS TABLE');
    console.log('-'.repeat(80));
    const { data: submissions, error: submissionsError } = await supabase
      .from('submissions')
      .select('*')
      .order('submitted_at', { ascending: false });
    
    if (submissionsError) {
      console.log('❌ Error:', submissionsError.message);
    } else {
      console.log(`Total Submissions: ${submissions?.length || 0}`);
      const correct = submissions?.filter(s => s.is_correct) || [];
      const incorrect = submissions?.filter(s => !s.is_correct) || [];
      console.log(`Correct: ${correct.length} (${submissions?.length ? ((correct.length / submissions.length) * 100).toFixed(1) : 0}%)`);
      console.log(`Incorrect: ${incorrect.length} (${submissions?.length ? ((incorrect.length / submissions.length) * 100).toFixed(1) : 0}%)`);
      
      if (submissions && submissions.length > 0) {
        console.log('\nRecent Submissions (Last 10):');
        submissions.slice(0, 10).forEach((s, i) => {
          const status = s.is_correct ? '✅ CORRECT' : '❌ WRONG';
          console.log(`  ${i + 1}. ${status} - Challenge: ${s.challenge_id.substring(0, 8)}... - Attempt: ${s.attempt_number} - ${new Date(s.submitted_at).toLocaleString()}`);
        });
      }
    }
    console.log('\n');

    // 6. Hints
    console.log('💡 HINTS TABLE');
    console.log('-'.repeat(80));
    const { data: hints, error: hintsError } = await supabase
      .from('hints')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (hintsError) {
      console.log('❌ Error:', hintsError.message);
    } else {
      console.log(`Total Hints: ${hints?.length || 0}`);
      
      if (hints && hints.length > 0) {
        const totalPenalty = hints.reduce((sum, h) => sum + (h.penalty_points || 0), 0);
        console.log(`Total Penalty Points: ${totalPenalty}`);
        console.log(`Average Penalty per Hint: ${(totalPenalty / hints.length).toFixed(1)} pts`);
      }
    }
    console.log('\n');

    // 7. Achievements
    console.log('🏆 ACHIEVEMENTS TABLE');
    console.log('-'.repeat(80));
    const { data: achievements, error: achievementsError } = await supabase
      .from('achievements')
      .select('*')
      .order('id', { ascending: true });
    
    if (achievementsError) {
      console.log('❌ Error:', achievementsError.message);
    } else {
      console.log(`Total Achievements: ${achievements?.length || 0}`);
      const active = achievements?.filter(a => a.is_active) || [];
      console.log(`Active: ${active.length}`);
      
      if (achievements && achievements.length > 0) {
        console.log('\nAchievement List:');
        achievements.forEach((a, i) => {
          const status = a.is_active ? '✅' : '❌';
          console.log(`  ${i + 1}. ${status} ${a.name} - ${a.description}`);
        });
      }
    }
    console.log('\n');

    // 8. Challenge Attachments
    console.log('📎 CHALLENGE ATTACHMENTS TABLE');
    console.log('-'.repeat(80));
    const { data: attachments, error: attachmentsError } = await supabase
      .from('challenge_attachments')
      .select('*')
      .order('uploaded_at', { ascending: false });
    
    if (attachmentsError) {
      console.log('❌ Error:', attachmentsError.message);
    } else {
      console.log(`Total Attachments: ${attachments?.length || 0}`);
      
      if (attachments && attachments.length > 0) {
        const totalSize = attachments.reduce((sum, a) => sum + a.file_size, 0);
        console.log(`Total Storage Used: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
        
        console.log('\nAttachment List:');
        attachments.forEach((a, i) => {
          console.log(`  ${i + 1}. ${a.file_name} - ${(a.file_size / 1024).toFixed(2)} KB - ${a.mime_type}`);
        });
      }
    }
    console.log('\n');

    // 9. Leaderboard View
    console.log('🏅 LEADERBOARD VIEW');
    console.log('-'.repeat(80));
    const { data: leaderboard, error: leaderboardError } = await supabase
      .from('leaderboard')
      .select('*')
      .order('total_points', { ascending: false })
      .limit(10);
    
    if (leaderboardError) {
      console.log('❌ Error:', leaderboardError.message);
    } else {
      console.log('Top 10 Users:');
      if (leaderboard && leaderboard.length > 0) {
        leaderboard.forEach((entry, i) => {
          console.log(`  ${i + 1}. ${entry.username} - ${entry.total_points} pts - Solved: ${entry.solved_challenges}`);
        });
      } else {
        console.log('  No entries yet');
      }
    }
    console.log('\n');

    console.log('='.repeat(80));
    console.log('SCAN COMPLETE');
    console.log('='.repeat(80));

  } catch (error) {
    console.error('❌ Fatal Error:', error.message);
    process.exit(1);
  }
}

scanDatabase();
