// Script to promote users to admin role
// Usage: node scripts/make-admin.js <email>
// Example: node scripts/make-admin.js admin@example.com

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

if (!supabaseServiceKey) {
  console.log('⚠️  Warning: Using anon key. This may fail due to RLS policies.');
  console.log('💡 Tip: Add SUPABASE_SERVICE_ROLE_KEY to .env.local for full access\n');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function makeAdmin(email) {
  if (!email) {
    console.error('❌ Error: Please provide an email address');
    console.log('Usage: node scripts/make-admin.js <email>');
    process.exit(1);
  }

  try {
    console.log(`🔍 Looking for user with email: ${email}`);

    // Find user by email
    const { data: user, error: findError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (findError || !user) {
      console.error(`❌ Error: User with email ${email} not found`);
      console.log('\n💡 Tip: Make sure the user has registered first');
      process.exit(1);
    }

    console.log(`✓ Found user: ${user.username} (${user.email})`);
    console.log(`  Current role: ${user.role}`);

    if (user.role === 'admin') {
      console.log('ℹ️  User is already an admin!');
      process.exit(0);
    }

    // Update user role to admin
    console.log('\n🔄 Updating user role to admin...');
    const { error: updateError } = await supabase
      .from('users')
      .update({ role: 'admin' })
      .eq('id', user.id);

    if (updateError) {
      console.error('❌ Error updating user role:', updateError.message);
      process.exit(1);
    }

    console.log('✅ Success! User is now an admin');
    console.log(`\n👤 Admin User Details:`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Username: ${user.username}`);
    console.log(`   Role: admin`);
    console.log(`\n🎉 ${user.username} can now access the admin dashboard!`);
  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
    process.exit(1);
  }
}

const email = process.argv[2];
makeAdmin(email);
