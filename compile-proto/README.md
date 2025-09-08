# 說明

安裝```python```、```nodejs```, 並在目錄下 ```npm i --save``` 安裝需要的 node_modules

每次build proto時, 會使用 ```package_template.json``` 改對應路徑後覆蓋 ```package.json```

將需要轉換的```proto檔```放到```proto```資料夾內

要注意```.proto```檔案內的 ```package```設定

成功執行```build_proto.bat```後會生成在```output```資料夾

# CocosCreator 
## 使用 long.js(選用)
將 ```long.js``` 勾選導入為插件

## 使用 protobuf.js(必要)
無 ```long.js``` >> ```protobuf.js``` 勾選導入為插件(獨立) 

有 ```long.js``` >> ```protobuf.js``` 勾選導入為插件，並依賴 ```long.js```


# 產出的js再用線上工具壓縮(目前先這樣)
https://www.toptal.com/developers/javascript-minifier