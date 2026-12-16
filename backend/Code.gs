// Google Apps Script — nhận RSVP + lưu bút và ghi vào Google Sheet của bạn.
const ADMIN_KEY = "DOI_MAT_KHAU_NAY"; // đổi thành mật khẩu quản trị của bạn
function sh_(){const ss=SpreadsheetApp.getActiveSpreadsheet();let s=ss.getSheetByName("Phản hồi");if(!s){s=ss.insertSheet("Phản hồi");s.appendRow(["Thời gian","Loại","Tên","Nội dung"])}return s}
function safe_(v,n){v=String(v||"").slice(0,n);return /^[=+\-@]/.test(v)?"'"+v:v}
function doPost(e){try{const d=JSON.parse(e.postData.contents);sh_().appendRow([new Date(),safe_(d.type,40),safe_(d.name,100),safe_(d.text,1000)]);return out_({ok:true})}catch(err){return out_({ok:false})}}
function doGet(e){if(!e.parameter||e.parameter.key!==ADMIN_KEY)return out_({ok:false,error:"key"});const rows=sh_().getDataRange().getValues().slice(1).map(r=>({time:r[0],type:r[1],name:r[2],text:r[3]})).reverse();return out_({ok:true,rows})}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
