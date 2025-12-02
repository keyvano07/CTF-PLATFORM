// Script to list all users and their roles
// Usage: node scripts/list-users.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL not found in .env.local');
  process.exit(1);
}

// Prefer service role key for admin operations, fall back to anon key
const supabaseKey = supabaseServiceKey || supabaseAnonKey;

if (!supabaseKey) {
  console.error('❌ Error: Supabase key not found in .env.local');
  console.log('\n📝 Please add SUPABASE_SERVICE_ROLE_KEY to .env.local');
  console.log('   Get it from: https://supabase.com/dashboard → Project Settings → API');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function listUsers() {
  try {
    console.log('📋 Fetching all users...\n');

    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching users:', error.message);
      process.exit(1);
    }

    if (!users || users.length === 0) {
      console.log('ℹ️  No users found in the database');
      console.log('\n💡 Tip: Users need to register first at /register');
      process.exit(0);
    }

    console.log(`✓ Found ${users.length} user(s)\n`);
    console.log('═══════════════════════════════════════════════════════════════');

    users.forEach((user, index) => {
      const roleIcon = user.role === 'admin' ? '👑' : '👤';
      const roleColor = user.role === 'admin' ? '\x1b[33m' : '\x1b[37m';
      const resetColor = '\x1b[0m';

      console.log(`\n${index + 1}. ${roleIcon} ${user.username}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role:  ${roleColor}${user.role}${resetColor}`);
      console.log(`   ID:    ${user.id}`);
      console.log(`   Created: ${new Date(user.created_at).toLocaleDateString()}`);
    });

    console.log('\n═══════════════════════════════════════════════════════════════');

    const adminCount = users.filter(u => u.role === 'admin').length;
    const userCount = users.filter(u => u.role === 'user').length;

    console.log(`\n📊 Summary:`);
    console.log(`   👑 Admins: ${adminCount}`);
    console.log(`   👤 Users:  ${userCount}`);
    console.log(`   Total:   ${users.length}`);

    if (adminCount === 0) {
      console.log('\n⚠️  No admins found!');
      console.log('💡 Tip: Use "node scripts/make-admin.js <email>" to promote a user');
    }
  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
    process.exit(1);
  }
}

listUsers();
