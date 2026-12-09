export function overlaps(a:{date:string;start:string;end:string},b:{date:string;start:string;end:string}){return a.date===b.date&&a.start<b.end&&b.start<a.end;}
