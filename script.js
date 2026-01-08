// 1. 先加载本地JSON数据
let allData = []; // 存储所有数据
fetch('data.json') // 读取本地数据文件
  .then(response => response.json())
  .then(data => {
    allData = data;
    renderTable(data); // 初始加载所有数据
  })
  .catch(error => console.log('加载数据失败：', error));

// 2. 渲染表格（把数据显示到页面）
function renderTable(data) {
  const tableBody = document.getElementById('dataTable');
  tableBody.innerHTML = ''; // 清空原有内容
  if (data.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="3">暂无数据</td></tr>';
    return;
  }
  // 循环生成表格行
  data.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.drugName}</td>
      <td>${item.geneName}</td>
      <td>${item.interaction}</td>
    `;
    tableBody.appendChild(row);
  });
}

// 3. 搜索功能（根据关键词筛选数据）
function searchData() {
  const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
  // 筛选包含关键词的数据（不区分大小写）
  const filteredData = allData.filter(item => 
    item.drugName.toLowerCase().includes(keyword) || 
    item.geneName.toLowerCase().includes(keyword)
  );
  renderTable(filteredData); // 显示筛选后的结果
}