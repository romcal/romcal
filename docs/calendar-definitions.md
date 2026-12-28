**:warning: The documentation above is written for romcal v2, and has not been updated yet to romcal v3.**

# Calendar definitions and contributions

- [Liturgical calendar building](#liturgical-calendar-building)
- [Particular calendars](#particular-calendars)
  - [Extending a liturgical day](#extending-a-liturgical-day)
  - [Overriding a date by its priority](#overriding-a-liturgical-day-by-its-priority)
  - [Overriding a date by its key](#overriding-a-liturgical-day-by-its-key)
  - [Overriding a liturgical day by its priority](#overriding-a-liturgical-day-by-its-priority)
  - [Removing general dates in national calendar output](#removing-liturgical-day-of-the-general-calendar-in-particular-calendar-output)
    - [The `drop` keyword](#the-drop-keyword)

## Liturgical calendar building

romcal is designed with extensibility in mind, to cater for unique scenarios that are common in the liturgical calendar.

When computing a calendar, romcal will first compute the main calendar for all **seasons** (all Sundays and weekdays occurring the whole year).
This first calendar level is very important, it defines all the basic liturgical days, for every day of the year, including calendar metadata, cycles, seasons and periods within the year...

Then, the **General Roman calendar** (GRC) is computed and combined on top of the season calendar.
Finally, a **particular calendar** (for a country, a diocese...) could also be computed on top of the General Roman calendar.

romcal always computes data for a whole liturgical year.
This is necessary to ensure that the right liturgical day is well defined for every date:
each liturgical day is depending on the proper of seasons or the sanctorale, and might be defined according to each other (including all [moveable feast](https://en.wikipedia.org/wiki/Moveable_feast)).

When all liturgical days are computed by romcal, they are ordered by date, and sorted by their precedence rank.
Each rite resolves the days of a date with its own rubrics; for the Roman Rite of 1969, these are the Universal Norms on the Liturgical Year and the Calendar (UNLY):

- The day that holds the highest place in the table of liturgical days (UNLY no. 59) is kept. Romcal sorts optional celebrations last. Within the same memorial rank (obligatory or optional), `allowSimilarRankItems` puts a memorial ahead of its peers. It does not change the order of feasts or solemnities.
- The other celebrations are omitted that year (UNLY no. 60), or kept after the first day as optional celebrations, e.g. an optional memorial on a weekday, or an obligatory memorial on a weekday of Lent (UNLY no. 14).
- [Coinciding obligatory memorials](#coinciding-obligatory-memorials) can have a specific rule in their calendar definitions.
- An impeded solemnity normally moves to the closest day outside nos. 1–8 of the table (UNLY no. 60). Romcal searches both sides of the conflict date within the generated year. It skips days already taken by another transferred solemnity and prefers the later date by convention when both are equally close.
- When a Sunday of Advent, Lent or Easter impedes a solemnity, the first candidate is the following Monday (UNLY no. 5). If Monday is unavailable, Romcal searches forward for the next eligible day by convention. On Palm Sunday and Easter Sunday, Romcal uses the closest-day rule unless a specific exception applies.
- In the General Roman Calendar, date exceptions apply when St Joseph or the Annunciation falls between Palm Sunday and the Second Sunday of Easter, inclusive. For St Joseph, Romcal tries the Saturday before Palm Sunday and [searches backwards](https://www.liturgyoffice.org.uk/Calendar/Sunday/OT2Solemnities.shtml) if it is occupied by a day in nos. 1–8. For example, in Ireland in 2035 and 2046, Romcal keeps St Patrick on Saturday 17 March and places St Joseph on Friday 16 March. The Annunciation is assigned to the Monday after the Second Sunday of Easter and takes its usual precedence there (UNLY no. 60).
- A ruling of the Holy See on the coincidence of two celebrations takes the place of the closest day for these two celebrations: when the Sacred Heart of Jesus falls on 24 June, it is celebrated on that day and the Nativity of St John the Baptist is anticipated to 23 June, except where St John the Baptist is the patron of a nation, a diocese, a city or a religious community, where the Sacred Heart is anticipated instead. The ruling was given for 2022 only; it is extrapolated to the later years in which the two coincide (2033 and 2044).
- An indult of the Holy See can keep a solemnity on its date over a Sunday that would impede it; the Sunday is then not celebrated that year. In Mexico, Our Lady of Guadalupe is kept on 12 December when it is a Sunday of Advent, in every such year (Congregation for Divine Worship, 17 January 2013, as reported by Desde la Fe and by ACI Prensa on the decree of the Mexican Episcopal Conference of 20 September 2021). The Mass of the Sunday gives its second reading and its collect to the Mass of Our Lady, which romcal does not show apart. In Ireland, St Patrick is kept on 17 March when it is a Sunday of Lent other than Palm Sunday, in every such year: the Holy See agreed to the request of the Irish bishops in 2019 (Universalis, Vatican News), and the solemnity is reported to be always celebrated, even on a Sunday (Aleteia, and the statement of the Irish bishops of 6 March 2024 for Sunday 17 March 2024); no standing indult is published. When 17 March falls in Holy Week (2008 is the only such year between 1990 and 2100), St Patrick is kept on the Saturday before Palm Sunday, 15 March 2008, as the Irish bishops decided (statement of March 2008, catholicbishops.ie). Their statement is silent on St Joseph, so the general norms apply: St Joseph is anticipated to the closest free day, Friday 14 March 2008 (UNLY no. 60). The General Roman Calendar keeps St Joseph on 15 March. In Ireland, `getOneLiturgicalDay` also returns 15 March in isolation and 14 March with `computeInWholeYear: true`. In Poland, Our Lady Queen of Poland is anticipated to Saturday 2 May when 3 May is a Sunday (always a Sunday of Easter), in every such year, instead of being transferred to the Monday: the Holy See allowed it in 2015 (bulletin of the Archdiocese of Gdańsk, May 2015) and in 2026 (communiqué of the Polish Bishops' Conference of 20 May 2025, as reported by Wprost).
- For other solemnities moved from Holy Week or the Easter Octave by a date exception targeting the Monday after Divine Mercy Sunday, Romcal treats that Monday as the first candidate. Examples include St George in England and St Adalbert in Poland (23 April). If a feast or solemnity already holds that Monday, Romcal tries the next eligible day. Optional celebrations do not block the transfer. In England, the feasts of St Catherine of Siena and St Mark took those Mondays in 2019 and 2022 respectively. The Liturgy Office lists St George on Tuesday 30 April in 2019 and the 2022 Ordo lists him on Tuesday 26 April.
- A transferred celebration competes with the other celebrations on its new date. If it has to move again, Romcal normally searches from that intermediate date. When another solemnity such as Pentecost impedes a Sunday celebration and the proposed Monday is occupied, Romcal searches both sides of the original Sunday. The [transfer metadata](data-output.md#transfers) preserves the original date. Romcal omits a solemnity if it cannot find an eligible day in the generated year.

romcal aims to give the calendar that is actually kept, and decides with these principles:

- The general norms apply by default. For local exceptions, cite an official source where available (an indult, a decree or a published calendar), otherwise a report of local practice. Document the source alongside the rule and cover it with a test. Local rules can affect the date definition, a date exception or the way the rite resolves a conflict.
- Where the local practice and the library disagree, the library is missing a source or an implementation; the practice is not treated as a deliberate departure from romcal.
- A ruling of the Holy See given for one year applies to that year. It is applied to the other years with the same coincidence only when its text says it stands, or when the extrapolation is stated beside it, as for the Sacred Heart and St John the Baptist above.
- A practice of a single diocese belongs to a calendar of that diocese, not to the calendar of its country.

By default, you will only get one liturgical day per date, followed by the optional celebrations of that date.

Output conforms to the revised liturgical calendar as approved by Paul VI in [Mysterii Paschalis](http://w2.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html) for the Roman Rite (post-Vatican II).
Rules followed by romcal are defined in the [_General Instruction on the Roman Missal_](https://www.catholicculture.org/culture/library/view.cfm?recnum=337) (GIRM) and the [_General Norms for the Liturgical Year and the Calendar_](https://www.catholicculture.org/culture/library/view.cfm?id=10842).

### Recurring weekdays

Use `recurring: 'weekly'` to place a celebration on the same weekday throughout a liturgical season. Both `dayOfWeek` (0 for Sunday through 6 for Saturday) and `season` are required.

```ts
// Every Saturday of Ordinary Time
{ recurring: 'weekly', dayOfWeek: 6, season: Romcal.Seasons.OrdinaryTime }
```

The season is that of the underlying weekday, even when an evening celebration starts a new season.

The General Roman Calendar offers the Blessed Virgin Mary as an optional memorial on Saturdays of Ordinary Time when no obligatory memorial or higher celebration takes precedence ([Universal Norms, no. 15](https://www.liturgyoffice.org.uk/Calendar/Info/GNLY.pdf#page=6)). The weekday remains first. Other optional memorials remain available.

Only sanctoral definitions can recur. The usual rules of precedence apply to each occurrence.

Recurring definitions cannot have `dateExceptions` or `alternativeTransferDateDefs`. When replacing a date that has inherited exceptions, clear them with `dateExceptions: []`. Adding the ID to `elevatedMemorialIds` affects every occurrence of an optional memorial.

For a recurring definition, `getOneLiturgicalDay` returns the `LiturgicalDay` for the first matching date. With `computeInWholeYear: true`, it returns the first occurrence that remains after applying precedence. Both lookups return `null` if they find no occurrence.

Use `generateCalendar` to get all occurrences. The single-date helper `buildDate` returns `null` for recurring definitions.

### Coinciding obligatory memorials

In the 1969 rite, `memorialCoincidence` applies when two or more obligatory memorials fall on the same day and no higher-ranking celebration takes precedence. A particular calendar can replace an inherited value. Omitting the property keeps the inherited value. There is no separate setting to clear it.

If none of the coinciding memorials defines or inherits `memorialCoincidence`, the usual rules of precedence apply.

- `makeAllOptional` keeps the weekday first, followed by the memorial that triggers the rule and the other memorials. The obligatory memorials become `OPTIONAL_MEMORIAL` with precedence `OPTIONAL_MEMORIAL_12` and `isOptional: true` for that occurrence. Their definitions retain their usual rank.
- `prevails` keeps the marked memorial obligatory and omits competing obligatory memorials without that value. It takes priority over `makeAllOptional`.

If several memorials have `prevails`, Romcal compares their positions in the table of precedence, ignoring `allowSimilarRankItems`. If the highest position is shared, Romcal keeps only the tied memorials as optional alongside the weekday and any existing optional memorials. This tie-break is a Romcal convention. Romcal lists tied winners or multiple `makeAllOptional` triggers in identifier order.

When calling `resolveOccurrences` directly, include the weekday if the memorials become optional. For plain JSON input, `rankName` uses the rank code when the rank changes.

The General Roman Calendar uses `makeAllOptional` for the Immaculate Heart of Mary ([notification of 8 December 1998, Prot. n. 2671/98/L](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20000630_memoria-immaculati-cordis-mariae-virginis_lt.html)).

The [notification of 24 March 2018](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20180324_notificazione-mater-ecclesiae_en.html) gives Mary, Mother of the Church, priority over a memorial of a saint or blessed, as with St Justin on 1 June 2020. Romcal uses `prevails` for this memorial. The setting also applies to other obligatory memorials, a broader scope than the notification explicitly covers.

The French national calendar uses `prevails` for the Immaculate Heart. The French ordos omit St Irenaeus in [2025](https://liturgie.catholique.fr/wp-content/uploads/sites/11/2024/02/Juin-2025.pdf#page=8), St Anthony of Padua in [2026](https://liturgie.catholique.fr/wp-content/uploads/sites/11/2026/02/33-ORDO-2025-2026-ANNEE-A.pdf#page=54) and St Boniface in [2027](https://liturgie.catholique.fr/wp-content/uploads/sites/11/2025/11/JUIN-2027.pdf#page=2). Applying this practice to other years and diocesan calendars is an extrapolation.

### Year-specific date exceptions

Use `ifIsYear` in `dateExceptions` to limit a date change to one civil year. Romcal checks the year of the original date in UTC, before applying exceptions or resolving conflicts. When generating the liturgical year 2025, for example, 8 December 2024 matches `ifIsYear: 2024`.

In 2017, Ash Wednesday fell on 1 March. The [2017 Ordo](https://www.liturgyoffice.org.uk/Calendar/2017/Ordo-2017.pdf#page=1) lists St David on 28 February in Wales. The Welsh calendar records that decision for 2017 alone.

```ts
dateDef: { month: 3, date: 1 },
dateExceptions: { ifIsYear: 2017, setDate: { month: 2, date: 28 } },
```

The calendar definition accepts integers from 0 to 9999 for `ifIsYear`. You can combine it with one of `ifIsDayOfWeek`, `ifIsSameAsDate` or `ifIsBetween`. Both conditions must match. In a list, each rule tests the original date and the last matching rule determines the date. The usual rules of precedence apply on that date.

A relative offset such as `{ addDay: 1 }` starts from the original date. A full date in a condition or in `setDate` uses its own `yearOffset`, independently of the one in `dateDef`.

A calendar inherits the list when it omits `dateExceptions`. Providing a new list replaces the inherited rules. Use `[]` to clear them.

Use matching versions of Romcal and the calendar package. Older versions ignore a year-only exception and can apply a combined rule every year the other condition matches.

## Particular calendars

As well as the General Roman calendar, romcal allows defining various particular calendar, that could serve specific regions, countries, dioceses, parishes, communities...
Currently, only country calendars are proposed from this romcal project. In a near future we plan to propose diocesan calendars, and offer an easy way to extend romcal with any third calendars to support all your needs.

You will find below some indications on the available features, to contribute to maintaining and improving calendars into romcal.

### Extending a liturgical day

This is especially useful to update a liturgical day already defined in the `general` Roman calendar, without having to redefine it entirely in the particular calendar.

For example, Saint Gregory the Great is a memorial in the `general` Roman calendar, but is a feast in England.
In the `england` calendar, we will only define a new entry with its `key` and the `extend: true` option. Then we only add what is different in England (here, the `rank` raised to feast).

```json5
{
  key: 'gregory_i_the_great_pope',
  extend: true,
  rank: Ranks.FEAST,
}
```

It's generally a good practice to extend an existing liturgical day, with its specifications for a particular calendar, instead of redefining multiple time the same liturgical day in different calendars.

For any extension or redefinition, there must be a corresponding source reference in the calendar to provide context for the definition. See [localization documentation](./localization.md) for more details on how these references should be structured.

### Overriding a liturgical day by its key

In most countries, All Saints and All Souls are always celebrated on the 1st and 2nd of November respectively. However, in England and Wales, if All Saints (1 November) falls on a Saturday, it is transferred to the Sunday and All Souls is transferred to Monday 3rd November.

romcal implements this unique difference by overriding the `allSouls` and `allSaints` celebrations in the particular calendars of `src/calendars/england.ts` and `src/calendars/wales.ts` (the original definition was in `src/calendars/general.ts`). The overriding dates in these calendars define a IIFE callback function for the `date` property that holds logic for determining if the date should be moved.

Since liturgical day in particular calendars have higher precedence than liturgical days in general calendar, the days of the particular definitions for All Saints and All Souls will override the ones in the general calendar.

Also, since prioritized liturgical days in the particular calendar can override days in the general calendar, the day definitions for All Saints and All Souls will now be taken from the particular calendar.

Therefore, it is important that the key in the particular calendar is **exactly** the same as the one in the general calendar so that romcal recognizes it for overriding. Typos (even case mismatch), will cause unexpected results.

### Overriding a liturgical day by its priority

Prioritizing a liturgical day allows it to:

- Override with the same key, a liturgical day that has a higher `rank`
- Prevent it from being overridden by other coinciding days

A liturgical day can be prioritized by adding `prioritized`: `true` to the `data` object in the given liturgical day object. See `src/lib/Celebrations.ts` for more examples.

All liturgical days in `src/lib/Celebrations.ts` (Christmas, Easter) are prioritized as they must override any other liturgical days in the liturgical calendar and cannot be overridden by any other coinciding liturgical day regardless of rank **unless** the coinciding liturgical day is itself prioritized.

For example, `allSaints` in `src/lib/Celebrations.ts` can be overridden by `allSaints` in `src/calendars/england.ts`) because the entry in that particular calendar was set with `prioritized`: `true`.

### Removing liturgical day of the general calendar, in particular calendar output

By default, romcal _does not_ remove any celebrations in its output. Instead, prioritization (see above) is the preferred way to go about overriding celebrations to exhibit different characteristics.

However, in some cases, a particular calendar may need to omit a celebration entirely from its output. For example, the possible reasons could be:

- that the given celebration is entirely irrelevant to the observances of the nation;
- when a celebration of two or more saints are celebrated jointly in the `general` roman calendar, but separately in the particular calendar;
- when a celebration of two or more saints are celebrated separately in the `general` roman calendar, but jointly in the particular calendar.

romcal enables this flexibility via the `drop` key.

#### The `drop` keyword

When defined, the `drop` key should contain a `boolean` value of `true` to indicate that the given celebration should be _removed_ from the calendar output.

Usually, this means excluding a celebration defined in `src/calendars/general.ts`. The construct would be defined in the relevant `national` calendar and look like this:

```javascript
{
  key: "",
  date: dayjs.utc(),
  drop: true
}
```

> When defining `drop`, only the `key` and `date` properties of the celebration are mandatory. Other keys do not have to be defined. `drop` operations also have higher precedence than overriding (meaning, they are run first before prioritization logic).
