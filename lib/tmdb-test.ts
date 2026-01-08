// Test script to verify TMDB API connectivity
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = 'ec73a219fbe2a8737e9ba1f35eea78f9';

async function testTMDBAPI() {
  console.log('🔍 Testing TMDB API Connection...\n');

  // Test 1: Trending Movies
  try {
    const trendingUrl = `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`;
    console.log('📡 Fetching:', trendingUrl);
    
    const response = await fetch(trendingUrl);
    console.log('✅ Status:', response.status, response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log('📊 Results:', data.results.length, 'movies');
      console.log('🎬 First movie:', data.results[0]?.title);
    } else {
      console.log('❌ Error:', await response.text());
    }
  } catch (error) {
    console.log('❌ Exception:', error);
  }

  console.log('\n---\n');

  // Test 2: Search
  try {
    const query = 'matrix';
    const searchUrl = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`;
    console.log('🔍 Searching for:', query);
    console.log('📡 Fetching:', searchUrl);
    
    const response = await fetch(searchUrl);
    console.log('✅ Status:', response.status, response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log('📊 Results:', data.results.length, 'movies found');
      if (data.results.length > 0) {
        console.log('🎬 First result:', data.results[0].title);
      }
    } else {
      console.log('❌ Error:', await response.text());
    }
  } catch (error) {
    console.log('❌ Exception:', error);
  }
}

testTMDBAPI();
