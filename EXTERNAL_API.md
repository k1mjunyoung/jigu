# The Space Devs API 필터 파라미터 정리

---

## 발사 시도 횟수 (Count 계열)

이 필터들은 전부 같은 패턴입니다. `__gt`(초과), `__gte`(이상), `__lt`(미만), `__lte`(이하) 접미사가 붙습니다.

| 파라미터                             | 의미                                       |
| ------------------------------------ | ------------------------------------------ |
| `agency_launch_attempt_count`        | 해당 기관의 누적 발사 시도 횟수            |
| `agency_launch_attempt_count_year`   | 해당 기관의 **올해** 발사 시도 횟수        |
| `location_launch_attempt_count`      | 해당 발사장의 누적 발사 시도 횟수          |
| `location_launch_attempt_count_year` | 해당 발사장의 **올해** 발사 시도 횟수      |
| `orbital_launch_attempt_count`       | 궤도 진입 발사 시도 횟수 (서브오비탈 제외) |
| `orbital_launch_attempt_count_year`  | 궤도 진입 발사 **올해** 시도 횟수          |
| `pad_launch_attempt_count`           | 특정 발사대의 누적 발사 시도 횟수          |
| `pad_launch_attempt_count_year`      | 특정 발사대의 **올해** 발사 시도 횟수      |

---

## 날짜/시간 필터

| 파라미터                      | 의미                         |
| ----------------------------- | ---------------------------- |
| `net__gte` / `net__gt`        | 발사 예정 시각 이상 / 초과   |
| `net__lte` / `net__lt`        | 발사 예정 시각 이하 / 미만   |
| `window_start__gte` 등        | 발사 가능 **시작** 시간 범위 |
| `window_end__gte` 등          | 발사 가능 **종료** 시간 범위 |
| `last_updated__gte` / `__lte` | 데이터 최종 수정일 범위      |
| `day`                         | 특정 일(day)로 필터          |
| `month`                       | 특정 월(month)로 필터        |
| `year`                        | 특정 연도로 필터             |

> `net`과 `window`의 차이: `net`은 "이 시각보다 이르지 않음(No Earlier Than)"으로 발사 목표 시각, `window`는 기상 등으로 인한 발사 가능 시간대입니다.

---

## 식별자/기본 정보

| 파라미터            | 의미                                     |
| ------------------- | ---------------------------------------- |
| `id`                | 발사 고유 ID                             |
| `name`              | 발사 이름                                |
| `slug`              | URL용 이름 (예: `falcon-9-starlink-123`) |
| `launch_designator` | 공식 발사 코드명                         |
| `serial_number`     | 로켓 시리얼 넘버                         |
| `status`            | 발사 상태 (단일 ID)                      |
| `status__ids`       | 발사 상태 (복수 ID, 콤마 구분)           |

---

## 로켓/기관 필터

| 파라미터                                               | 의미                                       |
| ------------------------------------------------------ | ------------------------------------------ |
| `lsp__id`                                              | 발사 서비스 제공 기관 ID (SpaceX, NASA 등) |
| `lsp__name`                                            | 발사 서비스 제공 기관 이름                 |
| `related_lsp__id` / `__name`                           | 연관 기관 ID / 이름                        |
| `launcher_config__id`                                  | 로켓 설정 ID                               |
| `rocket__configuration__id`                            | 로켓 구성 ID                               |
| `rocket__configuration__name`                          | 로켓 이름 (예: `Falcon 9`)                 |
| `rocket__configuration__full_name`                     | 로켓 풀네임                                |
| `rocket__configuration__full_name__icontains`          | 로켓 풀네임 **부분 검색** (대소문자 무시)  |
| `rocket__configuration__manufacturer__name`            | 제조사 이름                                |
| `rocket__configuration__manufacturer__name__icontains` | 제조사 이름 부분 검색                      |

---

## 우주선 필터

| 파라미터                                                | 의미                  |
| ------------------------------------------------------- | --------------------- |
| `rocket__spacecraftflight__spacecraft__id`              | 탑승 우주선 ID        |
| `rocket__spacecraftflight__spacecraft__name`            | 탑승 우주선 이름      |
| `rocket__spacecraftflight__spacecraft__name__icontains` | 우주선 이름 부분 검색 |
| `spacecraft_config__ids`                                | 우주선 설정 ID (복수) |

---

## 발사장/위치 필터

| 파라미터                             | 의미                    |
| ------------------------------------ | ----------------------- |
| `pad`                                | 발사대 ID               |
| `pad__location`                      | 발사장 위치 ID          |
| `pad__location__celestial_body__id`  | 천체 ID (지구=1, 달 등) |
| `location__ids`                      | 위치 ID (복수)          |
| `mission__orbit__celestial_body__id` | 미션 목표 천체 ID       |

---

## 미션 필터

| 파라미터                          | 의미                                       |
| --------------------------------- | ------------------------------------------ |
| `mission__agency__ids`            | 미션 담당 기관 ID                          |
| `mission__orbit__name`            | 목표 궤도 이름 (예: `LEO`, `GTO`)          |
| `mission__orbit__name__icontains` | 목표 궤도 이름 부분 검색                   |
| `program`                         | 우주 프로그램 ID (아르테미스, 스타링크 등) |

---

## 기타 필터

| 파라미터             | 의미                            |
| -------------------- | ------------------------------- |
| `is_crewed`          | 유인 발사 여부 (`true`/`false`) |
| `include_suborbital` | 서브오비탈(탄도) 비행 포함 여부 |
| `video_url`          | 중계 영상 URL 존재 여부         |

---

## 정렬 (Ordering)

| 필드                     | 의미                                |
| ------------------------ | ----------------------------------- |
| `ordering=net`           | 발사 예정 시각 오름차순 (임박한 순) |
| `ordering=-net`          | 발사 예정 시각 내림차순             |
| `ordering=name`          | 이름 오름차순                       |
| `ordering=-last_updated` | 최근 수정일 내림차순                |

---

## 임박한 발사 순 조회 예시

```
/launches/?ordering=net&net__gte=<현재ISO시각>&limit=10&format=json
```

### `__icontains` 가 붙은 것들의 의미

Django REST Framework 기반 API에서 자주 보이는 패턴입니다.

```
name=Falcon 9        → 완전 일치만
name__icontains=fal  → "fal" 포함이면 모두 매칭 (대소문자 무시)
```
