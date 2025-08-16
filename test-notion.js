import 'dotenv/config';
import { NotionService } from './dist/notion-service.js';

async function testNotionConnection() {
  console.log('🔍 測試 Notion API 連接...');
  
  try {
    const notionService = new NotionService();
    console.log('✅ NotionService 建立成功');
    
    // 測試搜尋功能
    console.log('🔍 測試搜尋頁面...');
    const searchResult = await notionService.searchPages('test');
    console.log(`✅ 搜尋成功！找到 ${searchResult.results?.length || 0} 個結果`);
    
    // 測試取得最近頁面
    console.log('📄 測試取得最近頁面...');
    const recentPages = await notionService.getRecentPages();
    console.log(`✅ 取得最近頁面成功！找到 ${recentPages.results?.length || 0} 個頁面`);
    
    // 測試取得資料庫
    console.log('🗃️ 測試取得資料庫...');
    const databases = await notionService.getDatabases();
    console.log(`✅ 取得資料庫成功！找到 ${databases.results?.length || 0} 個資料庫`);
    
    console.log('\n🎉 所有 Notion API 測試通過！');
    
  } catch (error) {
    console.error('❌ Notion API 測試失敗:', error.message);
    
    if (error.message && error.message.includes('Authentication')) {
      console.log('\n💡 請檢查：');
      console.log('   1. .env 檔案中的 NOTION_TOKEN 是否正確');
      console.log('   2. Token 是否已過期');
      console.log('   3. 整合是否仍然活躍');
    }
    
    process.exit(1);
  }
}

testNotionConnection();
