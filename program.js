var simplifyPath = function(path) {
    let check = path.split('/');
    let stack =[];

    for(let item of check){
        if(item === '' || item === '.') continue;
        else if(item === '..'){
            if(stack.length > 0) stack.pop();
        }else{
            stack.push(item);
        }
    }
    return '/'+stack.join('/');
};
  
