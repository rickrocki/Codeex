.class public abstract Li43;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Ljava/util/HashMap;

.field public static final b:[Ljava/lang/String;

.field public static final c:[Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 90

    .line 1
    sget-object v0, Landroid/os/Build;->DEVICE:Ljava/lang/String;

    .line 2
    .line 3
    sget-object v0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 4
    .line 5
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 6
    .line 7
    const-string v0, "(\\d\\d\\d\\d)\\-(\\d\\d)\\-(\\d\\d)[Tt ](\\d\\d):(\\d\\d):(\\d\\d)([\\.,](\\d+))?([Zz]|((\\+|\\-)(\\d?\\d):?(\\d\\d)))?"

    .line 8
    .line 9
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 10
    .line 11
    .line 12
    const-string v0, "^(-)?P(([0-9]*)Y)?(([0-9]*)M)?(([0-9]*)D)?(T(([0-9]*)H)?(([0-9]*)M)?(([0-9.]*)S)?)?$"

    .line 13
    .line 14
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 15
    .line 16
    .line 17
    const-string v0, "%([A-Fa-f0-9]{2})"

    .line 18
    .line 19
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 20
    .line 21
    .line 22
    const-string v0, "(?:.*\\.)?isml?(?:/(manifest(.*))?)?"

    .line 23
    .line 24
    const/4 v1, 0x2

    .line 25
    invoke-static {v0, v1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;I)Ljava/util/regex/Pattern;

    .line 26
    .line 27
    .line 28
    const-string v88, "hsn"

    .line 29
    .line 30
    const-string v89, "zh-hsn"

    .line 31
    .line 32
    const-string v2, "alb"

    .line 33
    .line 34
    const-string v3, "sq"

    .line 35
    .line 36
    const-string v4, "arm"

    .line 37
    .line 38
    const-string v5, "hy"

    .line 39
    .line 40
    const-string v6, "baq"

    .line 41
    .line 42
    const-string v7, "eu"

    .line 43
    .line 44
    const-string v8, "bur"

    .line 45
    .line 46
    const-string v9, "my"

    .line 47
    .line 48
    const-string v10, "tib"

    .line 49
    .line 50
    const-string v11, "bo"

    .line 51
    .line 52
    const-string v12, "chi"

    .line 53
    .line 54
    const-string v13, "zh"

    .line 55
    .line 56
    const-string v14, "cze"

    .line 57
    .line 58
    const-string v15, "cs"

    .line 59
    .line 60
    const-string v16, "dut"

    .line 61
    .line 62
    const-string v17, "nl"

    .line 63
    .line 64
    const-string v18, "ger"

    .line 65
    .line 66
    const-string v19, "de"

    .line 67
    .line 68
    const-string v20, "gre"

    .line 69
    .line 70
    const-string v21, "el"

    .line 71
    .line 72
    const-string v22, "fre"

    .line 73
    .line 74
    const-string v23, "fr"

    .line 75
    .line 76
    const-string v24, "geo"

    .line 77
    .line 78
    const-string v25, "ka"

    .line 79
    .line 80
    const-string v26, "ice"

    .line 81
    .line 82
    const-string v27, "is"

    .line 83
    .line 84
    const-string v28, "mac"

    .line 85
    .line 86
    const-string v29, "mk"

    .line 87
    .line 88
    const-string v30, "mao"

    .line 89
    .line 90
    const-string v31, "mi"

    .line 91
    .line 92
    const-string v32, "may"

    .line 93
    .line 94
    const-string v33, "ms"

    .line 95
    .line 96
    const-string v34, "per"

    .line 97
    .line 98
    const-string v35, "fa"

    .line 99
    .line 100
    const-string v36, "rum"

    .line 101
    .line 102
    const-string v37, "ro"

    .line 103
    .line 104
    const-string v38, "scc"

    .line 105
    .line 106
    const-string v39, "hbs-srp"

    .line 107
    .line 108
    const-string v40, "slo"

    .line 109
    .line 110
    const-string v41, "sk"

    .line 111
    .line 112
    const-string v42, "wel"

    .line 113
    .line 114
    const-string v43, "cy"

    .line 115
    .line 116
    const-string v44, "id"

    .line 117
    .line 118
    const-string v45, "ms-ind"

    .line 119
    .line 120
    const-string v46, "iw"

    .line 121
    .line 122
    const-string v47, "he"

    .line 123
    .line 124
    const-string v48, "heb"

    .line 125
    .line 126
    const-string v49, "he"

    .line 127
    .line 128
    const-string v50, "ji"

    .line 129
    .line 130
    const-string v51, "yi"

    .line 131
    .line 132
    const-string v52, "arb"

    .line 133
    .line 134
    const-string v53, "ar-arb"

    .line 135
    .line 136
    const-string v54, "in"

    .line 137
    .line 138
    const-string v55, "ms-ind"

    .line 139
    .line 140
    const-string v56, "ind"

    .line 141
    .line 142
    const-string v57, "ms-ind"

    .line 143
    .line 144
    const-string v58, "nb"

    .line 145
    .line 146
    const-string v59, "no-nob"

    .line 147
    .line 148
    const-string v60, "nob"

    .line 149
    .line 150
    const-string v61, "no-nob"

    .line 151
    .line 152
    const-string v62, "nn"

    .line 153
    .line 154
    const-string v63, "no-nno"

    .line 155
    .line 156
    const-string v64, "nno"

    .line 157
    .line 158
    const-string v65, "no-nno"

    .line 159
    .line 160
    const-string v66, "tw"

    .line 161
    .line 162
    const-string v67, "ak-twi"

    .line 163
    .line 164
    const-string v68, "twi"

    .line 165
    .line 166
    const-string v69, "ak-twi"

    .line 167
    .line 168
    const-string v70, "bs"

    .line 169
    .line 170
    const-string v71, "hbs-bos"

    .line 171
    .line 172
    const-string v72, "bos"

    .line 173
    .line 174
    const-string v73, "hbs-bos"

    .line 175
    .line 176
    const-string v74, "hr"

    .line 177
    .line 178
    const-string v75, "hbs-hrv"

    .line 179
    .line 180
    const-string v76, "hrv"

    .line 181
    .line 182
    const-string v77, "hbs-hrv"

    .line 183
    .line 184
    const-string v78, "sr"

    .line 185
    .line 186
    const-string v79, "hbs-srp"

    .line 187
    .line 188
    const-string v80, "srp"

    .line 189
    .line 190
    const-string v81, "hbs-srp"

    .line 191
    .line 192
    const-string v82, "cmn"

    .line 193
    .line 194
    const-string v83, "zh-cmn"

    .line 195
    .line 196
    const-string v84, "hak"

    .line 197
    .line 198
    const-string v85, "zh-hak"

    .line 199
    .line 200
    const-string v86, "nan"

    .line 201
    .line 202
    const-string v87, "zh-nan"

    .line 203
    .line 204
    filled-new-array/range {v2 .. v89}, [Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object v0

    .line 208
    sput-object v0, Li43;->b:[Ljava/lang/String;

    .line 209
    .line 210
    const-string v17, "zh-xiang"

    .line 211
    .line 212
    const-string v18, "zh-hsn"

    .line 213
    .line 214
    const-string v1, "i-lux"

    .line 215
    .line 216
    const-string v2, "lb"

    .line 217
    .line 218
    const-string v3, "i-hak"

    .line 219
    .line 220
    const-string v4, "zh-hak"

    .line 221
    .line 222
    const-string v5, "i-navajo"

    .line 223
    .line 224
    const-string v6, "nv"

    .line 225
    .line 226
    const-string v7, "no-bok"

    .line 227
    .line 228
    const-string v8, "no-nob"

    .line 229
    .line 230
    const-string v9, "no-nyn"

    .line 231
    .line 232
    const-string v10, "no-nno"

    .line 233
    .line 234
    const-string v11, "zh-guoyu"

    .line 235
    .line 236
    const-string v12, "zh-cmn"

    .line 237
    .line 238
    const-string v13, "zh-hakka"

    .line 239
    .line 240
    const-string v14, "zh-hak"

    .line 241
    .line 242
    const-string v15, "zh-min-nan"

    .line 243
    .line 244
    const-string v16, "zh-nan"

    .line 245
    .line 246
    filled-new-array/range {v1 .. v18}, [Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object v0

    .line 250
    sput-object v0, Li43;->c:[Ljava/lang/String;

    .line 251
    .line 252
    return-void
.end method

.method public static a(Ljava/lang/String;)Ljava/lang/String;
    .locals 10

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    const/16 v0, 0x5f

    .line 6
    .line 7
    const/16 v1, 0x2d

    .line 8
    .line 9
    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-nez v1, :cond_1

    .line 18
    .line 19
    const-string v1, "und"

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-nez v1, :cond_1

    .line 26
    .line 27
    move-object p0, v0

    .line 28
    :cond_1
    invoke-static {p0}, Lcv3;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string v0, "-"

    .line 33
    .line 34
    const/4 v1, 0x2

    .line 35
    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    const/4 v1, 0x0

    .line 40
    aget-object v0, v0, v1

    .line 41
    .line 42
    sget-object v2, Li43;->a:Ljava/util/HashMap;

    .line 43
    .line 44
    if-nez v2, :cond_5

    .line 45
    .line 46
    invoke-static {}, Ljava/util/Locale;->getISOLanguages()[Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    new-instance v3, Ljava/util/HashMap;

    .line 51
    .line 52
    array-length v4, v2

    .line 53
    sget-object v5, Li43;->b:[Ljava/lang/String;

    .line 54
    .line 55
    array-length v6, v5

    .line 56
    add-int/2addr v4, v6

    .line 57
    invoke-direct {v3, v4}, Ljava/util/HashMap;-><init>(I)V

    .line 58
    .line 59
    .line 60
    array-length v4, v2

    .line 61
    move v6, v1

    .line 62
    :goto_0
    if-ge v6, v4, :cond_3

    .line 63
    .line 64
    aget-object v7, v2, v6

    .line 65
    .line 66
    :try_start_0
    new-instance v8, Ljava/util/Locale;

    .line 67
    .line 68
    invoke-direct {v8, v7}, Ljava/util/Locale;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v8}, Ljava/util/Locale;->getISO3Language()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v8

    .line 75
    invoke-static {v8}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 76
    .line 77
    .line 78
    move-result v9

    .line 79
    if-nez v9, :cond_2

    .line 80
    .line 81
    invoke-virtual {v3, v8, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/util/MissingResourceException; {:try_start_0 .. :try_end_0} :catch_0

    .line 82
    .line 83
    .line 84
    :catch_0
    :cond_2
    add-int/lit8 v6, v6, 0x1

    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_3
    move v2, v1

    .line 88
    :goto_1
    array-length v4, v5

    .line 89
    if-ge v2, v4, :cond_4

    .line 90
    .line 91
    aget-object v4, v5, v2

    .line 92
    .line 93
    add-int/lit8 v6, v2, 0x1

    .line 94
    .line 95
    aget-object v6, v5, v6

    .line 96
    .line 97
    invoke-virtual {v3, v4, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    add-int/lit8 v2, v2, 0x2

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_4
    sput-object v3, Li43;->a:Ljava/util/HashMap;

    .line 104
    .line 105
    move-object v2, v3

    .line 106
    :cond_5
    invoke-virtual {v2, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v2

    .line 110
    check-cast v2, Ljava/lang/String;

    .line 111
    .line 112
    if-eqz v2, :cond_6

    .line 113
    .line 114
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    invoke-virtual {p0, v0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-virtual {v2, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    move-object v0, v2

    .line 127
    :cond_6
    const-string v2, "no"

    .line 128
    .line 129
    invoke-virtual {v2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    if-nez v2, :cond_7

    .line 134
    .line 135
    const-string v2, "i"

    .line 136
    .line 137
    invoke-virtual {v2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result v2

    .line 141
    if-nez v2, :cond_7

    .line 142
    .line 143
    const-string v2, "zh"

    .line 144
    .line 145
    invoke-virtual {v2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v0

    .line 149
    if-eqz v0, :cond_9

    .line 150
    .line 151
    :cond_7
    :goto_2
    sget-object v0, Li43;->c:[Ljava/lang/String;

    .line 152
    .line 153
    array-length v2, v0

    .line 154
    if-ge v1, v2, :cond_9

    .line 155
    .line 156
    aget-object v2, v0, v1

    .line 157
    .line 158
    invoke-virtual {p0, v2}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 159
    .line 160
    .line 161
    move-result v2

    .line 162
    if-eqz v2, :cond_8

    .line 163
    .line 164
    new-instance v2, Ljava/lang/StringBuilder;

    .line 165
    .line 166
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 167
    .line 168
    .line 169
    add-int/lit8 v3, v1, 0x1

    .line 170
    .line 171
    aget-object v3, v0, v3

    .line 172
    .line 173
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    aget-object v0, v0, v1

    .line 177
    .line 178
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 179
    .line 180
    .line 181
    move-result v0

    .line 182
    invoke-virtual {p0, v0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 187
    .line 188
    .line 189
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object p0

    .line 193
    goto :goto_3

    .line 194
    :cond_8
    add-int/lit8 v1, v1, 0x2

    .line 195
    .line 196
    goto :goto_2

    .line 197
    :cond_9
    :goto_3
    return-object p0
.end method

.method public static b(JJJ)J
    .locals 10

    .line 1
    sget-object v0, Ljava/math/RoundingMode;->HALF_UP:Ljava/math/RoundingMode;

    .line 2
    .line 3
    const-wide/16 v1, 0x0

    .line 4
    .line 5
    cmp-long v3, p0, v1

    .line 6
    .line 7
    if-eqz v3, :cond_10

    .line 8
    .line 9
    cmp-long v3, p2, v1

    .line 10
    .line 11
    if-eqz v3, :cond_10

    .line 12
    .line 13
    cmp-long v3, p4, p2

    .line 14
    .line 15
    if-ltz v3, :cond_0

    .line 16
    .line 17
    rem-long v3, p4, p2

    .line 18
    .line 19
    cmp-long v3, v3, v1

    .line 20
    .line 21
    if-nez v3, :cond_1

    .line 22
    .line 23
    sget-object v1, Ljava/math/RoundingMode;->UNNECESSARY:Ljava/math/RoundingMode;

    .line 24
    .line 25
    invoke-static {p4, p5, p2, p3, v1}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 26
    .line 27
    .line 28
    move-result-wide p2

    .line 29
    invoke-static {p0, p1, p2, p3, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 30
    .line 31
    .line 32
    move-result-wide p0

    .line 33
    return-wide p0

    .line 34
    :cond_0
    rem-long v3, p2, p4

    .line 35
    .line 36
    cmp-long v3, v3, v1

    .line 37
    .line 38
    if-nez v3, :cond_1

    .line 39
    .line 40
    sget-object v0, Ljava/math/RoundingMode;->UNNECESSARY:Ljava/math/RoundingMode;

    .line 41
    .line 42
    invoke-static {p2, p3, p4, p5, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 43
    .line 44
    .line 45
    move-result-wide p2

    .line 46
    invoke-static {p0, p1, p2, p3}, Lcj3;->d(JJ)J

    .line 47
    .line 48
    .line 49
    move-result-wide p0

    .line 50
    return-wide p0

    .line 51
    :cond_1
    cmp-long v3, p4, p0

    .line 52
    .line 53
    if-ltz v3, :cond_2

    .line 54
    .line 55
    rem-long v3, p4, p0

    .line 56
    .line 57
    cmp-long v1, v3, v1

    .line 58
    .line 59
    if-nez v1, :cond_3

    .line 60
    .line 61
    sget-object v1, Ljava/math/RoundingMode;->UNNECESSARY:Ljava/math/RoundingMode;

    .line 62
    .line 63
    invoke-static {p4, p5, p0, p1, v1}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 64
    .line 65
    .line 66
    move-result-wide p0

    .line 67
    invoke-static {p2, p3, p0, p1, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 68
    .line 69
    .line 70
    move-result-wide p0

    .line 71
    return-wide p0

    .line 72
    :cond_2
    rem-long v3, p0, p4

    .line 73
    .line 74
    cmp-long v1, v3, v1

    .line 75
    .line 76
    if-nez v1, :cond_3

    .line 77
    .line 78
    sget-object v0, Ljava/math/RoundingMode;->UNNECESSARY:Ljava/math/RoundingMode;

    .line 79
    .line 80
    invoke-static {p0, p1, p4, p5, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 81
    .line 82
    .line 83
    move-result-wide p0

    .line 84
    invoke-static {p2, p3, p0, p1}, Lcj3;->d(JJ)J

    .line 85
    .line 86
    .line 87
    move-result-wide p0

    .line 88
    return-wide p0

    .line 89
    :cond_3
    invoke-static {p0, p1, p2, p3}, Lcj3;->d(JJ)J

    .line 90
    .line 91
    .line 92
    move-result-wide v1

    .line 93
    const-wide v3, 0x7fffffffffffffffL

    .line 94
    .line 95
    .line 96
    .line 97
    .line 98
    cmp-long v5, v1, v3

    .line 99
    .line 100
    const-wide/high16 v6, -0x8000000000000000L

    .line 101
    .line 102
    if-eqz v5, :cond_4

    .line 103
    .line 104
    cmp-long v5, v1, v6

    .line 105
    .line 106
    if-eqz v5, :cond_4

    .line 107
    .line 108
    invoke-static {v1, v2, p4, p5, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 109
    .line 110
    .line 111
    move-result-wide p0

    .line 112
    return-wide p0

    .line 113
    :cond_4
    invoke-static {p2, p3}, Ljava/lang/Math;->abs(J)J

    .line 114
    .line 115
    .line 116
    move-result-wide v1

    .line 117
    invoke-static {p4, p5}, Ljava/lang/Math;->abs(J)J

    .line 118
    .line 119
    .line 120
    move-result-wide v8

    .line 121
    invoke-static {v1, v2, v8, v9}, Lcj3;->b(JJ)J

    .line 122
    .line 123
    .line 124
    move-result-wide v1

    .line 125
    sget-object v5, Ljava/math/RoundingMode;->UNNECESSARY:Ljava/math/RoundingMode;

    .line 126
    .line 127
    invoke-static {p2, p3, v1, v2, v5}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 128
    .line 129
    .line 130
    move-result-wide p2

    .line 131
    invoke-static {p4, p5, v1, v2, v5}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 132
    .line 133
    .line 134
    move-result-wide p4

    .line 135
    invoke-static {p0, p1}, Ljava/lang/Math;->abs(J)J

    .line 136
    .line 137
    .line 138
    move-result-wide v1

    .line 139
    invoke-static {p4, p5}, Ljava/lang/Math;->abs(J)J

    .line 140
    .line 141
    .line 142
    move-result-wide v8

    .line 143
    invoke-static {v1, v2, v8, v9}, Lcj3;->b(JJ)J

    .line 144
    .line 145
    .line 146
    move-result-wide v1

    .line 147
    invoke-static {p0, p1, v1, v2, v5}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 148
    .line 149
    .line 150
    move-result-wide p0

    .line 151
    invoke-static {p4, p5, v1, v2, v5}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 152
    .line 153
    .line 154
    move-result-wide p4

    .line 155
    invoke-static {p0, p1, p2, p3}, Lcj3;->d(JJ)J

    .line 156
    .line 157
    .line 158
    move-result-wide v1

    .line 159
    cmp-long v5, v1, v3

    .line 160
    .line 161
    if-eqz v5, :cond_5

    .line 162
    .line 163
    cmp-long v5, v1, v6

    .line 164
    .line 165
    if-eqz v5, :cond_5

    .line 166
    .line 167
    invoke-static {v1, v2, p4, p5, v0}, Lcj3;->a(JJLjava/math/RoundingMode;)J

    .line 168
    .line 169
    .line 170
    move-result-wide p0

    .line 171
    return-wide p0

    .line 172
    :cond_5
    long-to-double p2, p2

    .line 173
    long-to-double p4, p4

    .line 174
    div-double/2addr p2, p4

    .line 175
    long-to-double p0, p0

    .line 176
    mul-double/2addr p0, p2

    .line 177
    const-wide/high16 p2, 0x43e0000000000000L    # 9.223372036854776E18

    .line 178
    .line 179
    cmpl-double p4, p0, p2

    .line 180
    .line 181
    if-lez p4, :cond_6

    .line 182
    .line 183
    return-wide v3

    .line 184
    :cond_6
    const-wide/high16 p4, -0x3c20000000000000L    # -9.223372036854776E18

    .line 185
    .line 186
    cmpg-double v1, p0, p4

    .line 187
    .line 188
    if-gez v1, :cond_7

    .line 189
    .line 190
    return-wide v6

    .line 191
    :cond_7
    invoke-static {p0, p1}, Ljava/lang/Math;->getExponent(D)I

    .line 192
    .line 193
    .line 194
    move-result v1

    .line 195
    const/16 v2, 0x3ff

    .line 196
    .line 197
    if-gt v1, v2, :cond_f

    .line 198
    .line 199
    sget-object v1, Ldh0;->a:[I

    .line 200
    .line 201
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 202
    .line 203
    .line 204
    move-result v2

    .line 205
    aget v1, v1, v2

    .line 206
    .line 207
    const/4 v2, 0x1

    .line 208
    const-wide/16 v3, 0x1

    .line 209
    .line 210
    const-wide/16 v5, 0x0

    .line 211
    .line 212
    const-wide/high16 v7, 0x3fe0000000000000L    # 0.5

    .line 213
    .line 214
    packed-switch v1, :pswitch_data_0

    .line 215
    .line 216
    .line 217
    new-instance p0, Ljava/lang/AssertionError;

    .line 218
    .line 219
    invoke-direct {p0}, Ljava/lang/AssertionError;-><init>()V

    .line 220
    .line 221
    .line 222
    throw p0

    .line 223
    :pswitch_0
    invoke-static {p0, p1}, Ljava/lang/Math;->rint(D)D

    .line 224
    .line 225
    .line 226
    move-result-wide v3

    .line 227
    sub-double v5, p0, v3

    .line 228
    .line 229
    invoke-static {v5, v6}, Ljava/lang/Math;->abs(D)D

    .line 230
    .line 231
    .line 232
    move-result-wide v5

    .line 233
    cmpl-double v1, v5, v7

    .line 234
    .line 235
    if-nez v1, :cond_a

    .line 236
    .line 237
    goto :goto_2

    .line 238
    :pswitch_1
    invoke-static {p0, p1}, Ljava/lang/Math;->rint(D)D

    .line 239
    .line 240
    .line 241
    move-result-wide v3

    .line 242
    sub-double v5, p0, v3

    .line 243
    .line 244
    invoke-static {v5, v6}, Ljava/lang/Math;->abs(D)D

    .line 245
    .line 246
    .line 247
    move-result-wide v5

    .line 248
    cmpl-double v1, v5, v7

    .line 249
    .line 250
    if-nez v1, :cond_a

    .line 251
    .line 252
    invoke-static {v7, v8, p0, p1}, Ljava/lang/Math;->copySign(DD)D

    .line 253
    .line 254
    .line 255
    move-result-wide v3

    .line 256
    add-double/2addr v3, p0

    .line 257
    goto :goto_3

    .line 258
    :pswitch_2
    invoke-static {p0, p1}, Ljava/lang/Math;->rint(D)D

    .line 259
    .line 260
    .line 261
    move-result-wide v3

    .line 262
    goto :goto_3

    .line 263
    :pswitch_3
    invoke-static {p0, p1}, Loz3;->a(D)Z

    .line 264
    .line 265
    .line 266
    move-result v1

    .line 267
    if-nez v1, :cond_9

    .line 268
    .line 269
    double-to-long v3, p0

    .line 270
    cmpl-double v1, p0, v5

    .line 271
    .line 272
    if-lez v1, :cond_8

    .line 273
    .line 274
    move v1, v2

    .line 275
    goto :goto_0

    .line 276
    :cond_8
    const/4 v1, -0x1

    .line 277
    :goto_0
    int-to-long v5, v1

    .line 278
    add-long/2addr v3, v5

    .line 279
    long-to-double v3, v3

    .line 280
    goto :goto_3

    .line 281
    :pswitch_4
    cmpg-double v1, p0, v5

    .line 282
    .line 283
    if-lez v1, :cond_9

    .line 284
    .line 285
    invoke-static {p0, p1}, Loz3;->a(D)Z

    .line 286
    .line 287
    .line 288
    move-result v1

    .line 289
    if-nez v1, :cond_9

    .line 290
    .line 291
    double-to-long v5, p0

    .line 292
    add-long/2addr v5, v3

    .line 293
    :goto_1
    long-to-double v3, v5

    .line 294
    goto :goto_3

    .line 295
    :pswitch_5
    cmpl-double v1, p0, v5

    .line 296
    .line 297
    if-gez v1, :cond_9

    .line 298
    .line 299
    invoke-static {p0, p1}, Loz3;->a(D)Z

    .line 300
    .line 301
    .line 302
    move-result v1

    .line 303
    if-nez v1, :cond_9

    .line 304
    .line 305
    double-to-long v5, p0

    .line 306
    sub-long/2addr v5, v3

    .line 307
    goto :goto_1

    .line 308
    :pswitch_6
    invoke-static {p0, p1}, Loz3;->a(D)Z

    .line 309
    .line 310
    .line 311
    move-result v1

    .line 312
    if-eqz v1, :cond_e

    .line 313
    .line 314
    :cond_9
    :goto_2
    :pswitch_7
    move-wide v3, p0

    .line 315
    :cond_a
    :goto_3
    sub-double/2addr p4, v3

    .line 316
    const-wide/high16 v5, 0x3ff0000000000000L    # 1.0

    .line 317
    .line 318
    cmpg-double p4, p4, v5

    .line 319
    .line 320
    const/4 p5, 0x0

    .line 321
    if-gez p4, :cond_b

    .line 322
    .line 323
    move p4, v2

    .line 324
    goto :goto_4

    .line 325
    :cond_b
    move p4, p5

    .line 326
    :goto_4
    cmpg-double p2, v3, p2

    .line 327
    .line 328
    if-ltz p2, :cond_c

    .line 329
    .line 330
    move v2, p5

    .line 331
    :cond_c
    and-int/2addr p4, v2

    .line 332
    if-eqz p4, :cond_d

    .line 333
    .line 334
    double-to-long p0, v3

    .line 335
    return-wide p0

    .line 336
    :cond_d
    new-instance p2, Ljava/lang/ArithmeticException;

    .line 337
    .line 338
    new-instance p3, Ljava/lang/StringBuilder;

    .line 339
    .line 340
    const-string p4, "rounded value is out of range for input "

    .line 341
    .line 342
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {p3, p0, p1}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 346
    .line 347
    .line 348
    const-string p0, " and rounding mode "

    .line 349
    .line 350
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 351
    .line 352
    .line 353
    invoke-virtual {p3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 354
    .line 355
    .line 356
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 357
    .line 358
    .line 359
    move-result-object p0

    .line 360
    invoke-direct {p2, p0}, Ljava/lang/ArithmeticException;-><init>(Ljava/lang/String;)V

    .line 361
    .line 362
    .line 363
    throw p2

    .line 364
    :cond_e
    new-instance p0, Ljava/lang/ArithmeticException;

    .line 365
    .line 366
    const-string p1, "mode was UNNECESSARY, but rounding was necessary"

    .line 367
    .line 368
    invoke-direct {p0, p1}, Ljava/lang/ArithmeticException;-><init>(Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    throw p0

    .line 372
    :cond_f
    new-instance p0, Ljava/lang/ArithmeticException;

    .line 373
    .line 374
    const-string p1, "input is infinite or NaN"

    .line 375
    .line 376
    invoke-direct {p0, p1}, Ljava/lang/ArithmeticException;-><init>(Ljava/lang/String;)V

    .line 377
    .line 378
    .line 379
    throw p0

    .line 380
    :cond_10
    return-wide v1

    .line 381
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_7
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static varargs c([I)[B
    .locals 8

    .line 1
    array-length v0, p0

    .line 2
    shl-int/lit8 v0, v0, 0x2

    .line 3
    .line 4
    new-array v0, v0, [B

    .line 5
    .line 6
    array-length v1, p0

    .line 7
    const/4 v2, 0x0

    .line 8
    move v3, v2

    .line 9
    :goto_0
    if-ge v2, v1, :cond_0

    .line 10
    .line 11
    aget v4, p0, v2

    .line 12
    .line 13
    add-int/lit8 v5, v3, 0x1

    .line 14
    .line 15
    shr-int/lit8 v6, v4, 0x18

    .line 16
    .line 17
    int-to-byte v6, v6

    .line 18
    aput-byte v6, v0, v3

    .line 19
    .line 20
    add-int/lit8 v6, v3, 0x2

    .line 21
    .line 22
    shr-int/lit8 v7, v4, 0x10

    .line 23
    .line 24
    int-to-byte v7, v7

    .line 25
    aput-byte v7, v0, v5

    .line 26
    .line 27
    add-int/lit8 v5, v3, 0x3

    .line 28
    .line 29
    shr-int/lit8 v7, v4, 0x8

    .line 30
    .line 31
    int-to-byte v7, v7

    .line 32
    aput-byte v7, v0, v6

    .line 33
    .line 34
    add-int/lit8 v3, v3, 0x4

    .line 35
    .line 36
    int-to-byte v4, v4

    .line 37
    aput-byte v4, v0, v5

    .line 38
    .line 39
    add-int/lit8 v2, v2, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_0
    return-object v0
.end method
