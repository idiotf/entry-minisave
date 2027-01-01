# Entry MiniSave

엔트리에서 고용량의 작품을 원활하게 저장할 수 있게 해줍니다.

## 작동 원리

핵심 원리는 **작품 내 오브젝트/함수의 JSON 코드에서 불필요한 속성들을 제거하는 것**입니다.

**Before**
```json
"[[{\"id\":\"a9do\",\"x\":50,\"y\":30,\"type\":\"when_run_button_click\",\"params\":[null],\"statements\":[],\"movable\":null,\"deletable\":1,\"emphasized\":false,\"readOnly\":null,\"copyable\":true,\"assemble\":true,\"extensions\":[]},{\"id\":\"st9q\",\"x\":0,\"y\":0,\"type\":\"set_visible_project_timer\",\"params\":[null,\"HIDE\",null,null],\"statements\":[],\"movable\":null,\"deletable\":1,\"emphasized\":false,\"readOnly\":null,\"copyable\":true,\"assemble\":true,\"extensions\":[]}]]"
```

**After**
```json
"[[{\"x\":50,\"y\":30,\"type\":\"when_run_button_click\"},{\"type\":\"set_visible_project_timer\",\"params\":[null,\"HIDE\"]}]]"
```

- 기본값으로 설정된 불필요한 속성들을 궁극적으로 제거
  - `id`
  - `_backupParams`
  - `assemble` = `true`
  - `copyable` = `true`
  - `deletable` = `1`
  - `emphasized` = `false`
  - `movable` = `null`
  - `readOnly` = `null`
  - `extensions` = `[]`
- `x`, `y` 같이 작품 편집 시 필요한 속성은 보존
- `params` 배열에서 후행 `null`들을 제거한 뒤 만약 빈 배열이 되면 제거
- 마찬가지로 `statements` 배열에서 후행 빈 배열들을 제거한 뒤 만약 빈 배열이 되면 제거

## 유의사항

- 이 확장 프로그램은 작품의 **코드 용량**을 줄이는데 특화되어 있습니다.
- 대용량 변수, 리스트, 테이블의 데이터는 전혀 압축되지 않습니다.
