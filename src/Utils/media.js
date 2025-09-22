
export function imageUrl(path) {
    if (!path) return "";
    
    if (/^https?:\/\//i.test(path)) return path;
  
    
    const clean = String(path)
      .replace(/^public\//i, "")  
      .replace(/^\/+/, "");       
  
    return `${process.env.PUBLIC_URL}/${clean}`;
  }
  