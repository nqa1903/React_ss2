function typeConsole(type = "log"){
    console[type](`Đây là type : ${type}`);
}
typeConsole("warn");
typeConsole("log");
typeConsole("error");
typeConsole();