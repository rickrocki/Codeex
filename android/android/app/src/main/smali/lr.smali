.class public abstract Llr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldn;


# static fields
.field public static final W:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Llr;->W:Ljava/lang/Object;

    .line 7
    .line 8
    return-void
.end method

.method public static final a(IILjava/lang/String;)Ljava/net/InetAddress;
    .locals 17

    .line 1
    move/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    const/16 v2, 0x10

    .line 6
    .line 7
    new-array v3, v2, [B

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v5, -0x1

    .line 11
    move/from16 v6, p0

    .line 12
    .line 13
    move v7, v4

    .line 14
    move v8, v5

    .line 15
    move v9, v8

    .line 16
    :goto_0
    if-ge v6, v0, :cond_8

    .line 17
    .line 18
    if-eq v7, v2, :cond_9

    .line 19
    .line 20
    add-int/lit8 v10, v6, 0x2

    .line 21
    .line 22
    const/16 v11, 0xff

    .line 23
    .line 24
    if-gt v10, v0, :cond_0

    .line 25
    .line 26
    const-string v12, "::"

    .line 27
    .line 28
    invoke-static {v1, v12, v6, v4}, Lzq2;->n(Ljava/lang/String;Ljava/lang/String;IZ)Z

    .line 29
    .line 30
    .line 31
    move-result v12

    .line 32
    if-eqz v12, :cond_0

    .line 33
    .line 34
    if-ne v8, v5, :cond_9

    .line 35
    .line 36
    add-int/lit8 v7, v7, 0x2

    .line 37
    .line 38
    move v8, v7

    .line 39
    if-eq v10, v0, :cond_8

    .line 40
    .line 41
    move v9, v10

    .line 42
    goto/16 :goto_3

    .line 43
    .line 44
    :cond_0
    if-eqz v7, :cond_1

    .line 45
    .line 46
    const-string v10, ":"

    .line 47
    .line 48
    invoke-static {v1, v10, v6, v4}, Lzq2;->n(Ljava/lang/String;Ljava/lang/String;IZ)Z

    .line 49
    .line 50
    .line 51
    move-result v10

    .line 52
    if-eqz v10, :cond_2

    .line 53
    .line 54
    add-int/lit8 v6, v6, 0x1

    .line 55
    .line 56
    :cond_1
    move v9, v6

    .line 57
    goto :goto_3

    .line 58
    :cond_2
    const-string v10, "."

    .line 59
    .line 60
    invoke-static {v1, v10, v6, v4}, Lzq2;->n(Ljava/lang/String;Ljava/lang/String;IZ)Z

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    if-eqz v6, :cond_9

    .line 65
    .line 66
    add-int/lit8 v6, v7, -0x2

    .line 67
    .line 68
    move v10, v6

    .line 69
    :goto_1
    if-ge v9, v0, :cond_6

    .line 70
    .line 71
    if-eq v10, v2, :cond_9

    .line 72
    .line 73
    if-eq v10, v6, :cond_3

    .line 74
    .line 75
    invoke-virtual {v1, v9}, Ljava/lang/String;->charAt(I)C

    .line 76
    .line 77
    .line 78
    move-result v12

    .line 79
    const/16 v13, 0x2e

    .line 80
    .line 81
    if-ne v12, v13, :cond_9

    .line 82
    .line 83
    add-int/lit8 v9, v9, 0x1

    .line 84
    .line 85
    :cond_3
    move v13, v4

    .line 86
    move v12, v9

    .line 87
    :goto_2
    if-ge v12, v0, :cond_5

    .line 88
    .line 89
    invoke-virtual {v1, v12}, Ljava/lang/String;->charAt(I)C

    .line 90
    .line 91
    .line 92
    move-result v14

    .line 93
    const/16 v15, 0x30

    .line 94
    .line 95
    invoke-static {v14, v15}, Lag1;->g(II)I

    .line 96
    .line 97
    .line 98
    move-result v16

    .line 99
    if-ltz v16, :cond_5

    .line 100
    .line 101
    move/from16 p0, v15

    .line 102
    .line 103
    const/16 v15, 0x39

    .line 104
    .line 105
    invoke-static {v14, v15}, Lag1;->g(II)I

    .line 106
    .line 107
    .line 108
    move-result v15

    .line 109
    if-gtz v15, :cond_5

    .line 110
    .line 111
    if-nez v13, :cond_4

    .line 112
    .line 113
    if-ne v9, v12, :cond_9

    .line 114
    .line 115
    :cond_4
    mul-int/lit8 v13, v13, 0xa

    .line 116
    .line 117
    add-int/2addr v13, v14

    .line 118
    add-int/lit8 v13, v13, -0x30

    .line 119
    .line 120
    if-gt v13, v11, :cond_9

    .line 121
    .line 122
    add-int/lit8 v12, v12, 0x1

    .line 123
    .line 124
    goto :goto_2

    .line 125
    :cond_5
    sub-int v9, v12, v9

    .line 126
    .line 127
    if-eqz v9, :cond_9

    .line 128
    .line 129
    add-int/lit8 v9, v10, 0x1

    .line 130
    .line 131
    int-to-byte v13, v13

    .line 132
    aput-byte v13, v3, v10

    .line 133
    .line 134
    move v10, v9

    .line 135
    move v9, v12

    .line 136
    goto :goto_1

    .line 137
    :cond_6
    add-int/lit8 v0, v7, 0x2

    .line 138
    .line 139
    if-ne v10, v0, :cond_9

    .line 140
    .line 141
    add-int/lit8 v7, v7, 0x2

    .line 142
    .line 143
    goto :goto_5

    .line 144
    :goto_3
    move v10, v4

    .line 145
    move v6, v9

    .line 146
    :goto_4
    if-ge v6, v0, :cond_7

    .line 147
    .line 148
    invoke-virtual {v1, v6}, Ljava/lang/String;->charAt(I)C

    .line 149
    .line 150
    .line 151
    move-result v12

    .line 152
    invoke-static {v12}, Lh43;->q(C)I

    .line 153
    .line 154
    .line 155
    move-result v12

    .line 156
    if-eq v12, v5, :cond_7

    .line 157
    .line 158
    shl-int/lit8 v10, v10, 0x4

    .line 159
    .line 160
    add-int/2addr v10, v12

    .line 161
    add-int/lit8 v6, v6, 0x1

    .line 162
    .line 163
    goto :goto_4

    .line 164
    :cond_7
    sub-int v12, v6, v9

    .line 165
    .line 166
    if-eqz v12, :cond_9

    .line 167
    .line 168
    const/4 v13, 0x4

    .line 169
    if-gt v12, v13, :cond_9

    .line 170
    .line 171
    add-int/lit8 v12, v7, 0x1

    .line 172
    .line 173
    ushr-int/lit8 v13, v10, 0x8

    .line 174
    .line 175
    and-int/2addr v13, v11

    .line 176
    int-to-byte v11, v13

    .line 177
    aput-byte v11, v3, v7

    .line 178
    .line 179
    add-int/lit8 v7, v7, 0x2

    .line 180
    .line 181
    and-int/lit16 v10, v10, 0xff

    .line 182
    .line 183
    int-to-byte v10, v10

    .line 184
    aput-byte v10, v3, v12

    .line 185
    .line 186
    goto/16 :goto_0

    .line 187
    .line 188
    :cond_8
    :goto_5
    if-eq v7, v2, :cond_b

    .line 189
    .line 190
    if-ne v8, v5, :cond_a

    .line 191
    .line 192
    :cond_9
    const/4 v0, 0x0

    .line 193
    return-object v0

    .line 194
    :cond_a
    sub-int v0, v7, v8

    .line 195
    .line 196
    rsub-int/lit8 v1, v0, 0x10

    .line 197
    .line 198
    invoke-static {v3, v8, v3, v1, v0}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 199
    .line 200
    .line 201
    sub-int/2addr v2, v7

    .line 202
    add-int/2addr v2, v8

    .line 203
    invoke-static {v3, v8, v2, v4}, Ljava/util/Arrays;->fill([BIIB)V

    .line 204
    .line 205
    .line 206
    :cond_b
    invoke-static {v3}, Ljava/net/InetAddress;->getByAddress([B)Ljava/net/InetAddress;

    .line 207
    .line 208
    .line 209
    move-result-object v0

    .line 210
    return-object v0
.end method

.method public static b(Landroid/content/Context;Ljava/lang/String;)V
    .locals 5

    .line 1
    sget-object v0, Llr;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    const-string v1, ""

    .line 5
    .line 6
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    const-string p1, "androidx.appcompat.app.AppCompatDelegate.application_locales_record_file"

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Landroid/content/Context;->deleteFile(Ljava/lang/String;)Z

    .line 15
    .line 16
    .line 17
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 18
    return-void

    .line 19
    :cond_0
    :try_start_1
    const-string v1, "androidx.appcompat.app.AppCompatDelegate.application_locales_record_file"

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    invoke-virtual {p0, v1, v2}, Landroid/content/Context;->openFileOutput(Ljava/lang/String;I)Ljava/io/FileOutputStream;

    .line 23
    .line 24
    .line 25
    move-result-object p0
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 26
    :try_start_2
    invoke-static {}, Landroid/util/Xml;->newSerializer()Lorg/xmlpull/v1/XmlSerializer;

    .line 27
    .line 28
    .line 29
    move-result-object v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 30
    const/4 v2, 0x0

    .line 31
    :try_start_3
    invoke-interface {v1, p0, v2}, Lorg/xmlpull/v1/XmlSerializer;->setOutput(Ljava/io/OutputStream;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const-string v3, "UTF-8"

    .line 35
    .line 36
    sget-object v4, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 37
    .line 38
    invoke-interface {v1, v3, v4}, Lorg/xmlpull/v1/XmlSerializer;->startDocument(Ljava/lang/String;Ljava/lang/Boolean;)V

    .line 39
    .line 40
    .line 41
    const-string v3, "locales"

    .line 42
    .line 43
    invoke-interface {v1, v2, v3}, Lorg/xmlpull/v1/XmlSerializer;->startTag(Ljava/lang/String;Ljava/lang/String;)Lorg/xmlpull/v1/XmlSerializer;

    .line 44
    .line 45
    .line 46
    const-string v3, "application_locales"

    .line 47
    .line 48
    invoke-interface {v1, v2, v3, p1}, Lorg/xmlpull/v1/XmlSerializer;->attribute(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lorg/xmlpull/v1/XmlSerializer;

    .line 49
    .line 50
    .line 51
    const-string p1, "locales"

    .line 52
    .line 53
    invoke-interface {v1, v2, p1}, Lorg/xmlpull/v1/XmlSerializer;->endTag(Ljava/lang/String;Ljava/lang/String;)Lorg/xmlpull/v1/XmlSerializer;

    .line 54
    .line 55
    .line 56
    invoke-interface {v1}, Lorg/xmlpull/v1/XmlSerializer;->endDocument()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 57
    .line 58
    .line 59
    if-eqz p0, :cond_1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :catch_0
    move-exception p1

    .line 63
    :try_start_4
    const-string v1, "AppLocalesStorageHelper"

    .line 64
    .line 65
    const-string v2, "Storing App Locales : Failed to persist app-locales in storage "

    .line 66
    .line 67
    invoke-static {v1, v2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 68
    .line 69
    .line 70
    if-eqz p0, :cond_1

    .line 71
    .line 72
    :goto_0
    :try_start_5
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_1
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 73
    .line 74
    .line 75
    :catch_1
    :cond_1
    :try_start_6
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 76
    goto :goto_1

    .line 77
    :catchall_0
    move-exception p1

    .line 78
    if-eqz p0, :cond_2

    .line 79
    .line 80
    :try_start_7
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V
    :try_end_7
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_2
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 81
    .line 82
    .line 83
    :catch_2
    :cond_2
    :try_start_8
    throw p1

    .line 84
    :catch_3
    const-string p0, "AppLocalesStorageHelper"

    .line 85
    .line 86
    const-string p1, "Storing App Locales : FileNotFoundException: Cannot open file androidx.appcompat.app.AppCompatDelegate.application_locales_record_file for writing "

    .line 87
    .line 88
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 89
    .line 90
    .line 91
    monitor-exit v0

    .line 92
    :goto_1
    return-void

    .line 93
    :goto_2
    monitor-exit v0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 94
    throw p0

    .line 95
    :catchall_1
    move-exception p0

    .line 96
    goto :goto_2
.end method

.method public static c(Landroid/content/Context;)Ljava/lang/String;
    .locals 8

    .line 1
    sget-object v0, Llr;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    const-string v1, ""
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 5
    .line 6
    :try_start_1
    const-string v2, "androidx.appcompat.app.AppCompatDelegate.application_locales_record_file"

    .line 7
    .line 8
    invoke-virtual {p0, v2}, Landroid/content/Context;->openFileInput(Ljava/lang/String;)Ljava/io/FileInputStream;

    .line 9
    .line 10
    .line 11
    move-result-object v2
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 12
    :try_start_2
    invoke-static {}, Landroid/util/Xml;->newPullParser()Lorg/xmlpull/v1/XmlPullParser;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    const-string v4, "UTF-8"

    .line 17
    .line 18
    invoke-interface {v3, v2, v4}, Lorg/xmlpull/v1/XmlPullParser;->setInput(Ljava/io/InputStream;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-interface {v3}, Lorg/xmlpull/v1/XmlPullParser;->getDepth()I

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    :cond_0
    invoke-interface {v3}, Lorg/xmlpull/v1/XmlPullParser;->next()I

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    const/4 v6, 0x1

    .line 30
    if-eq v5, v6, :cond_2

    .line 31
    .line 32
    const/4 v6, 0x3

    .line 33
    if-ne v5, v6, :cond_1

    .line 34
    .line 35
    invoke-interface {v3}, Lorg/xmlpull/v1/XmlPullParser;->getDepth()I

    .line 36
    .line 37
    .line 38
    move-result v7

    .line 39
    if-le v7, v4, :cond_2

    .line 40
    .line 41
    :cond_1
    if-eq v5, v6, :cond_0

    .line 42
    .line 43
    const/4 v6, 0x4

    .line 44
    if-eq v5, v6, :cond_0

    .line 45
    .line 46
    invoke-interface {v3}, Lorg/xmlpull/v1/XmlPullParser;->getName()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    const-string v6, "locales"

    .line 51
    .line 52
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    if-eqz v5, :cond_0

    .line 57
    .line 58
    const-string v4, "application_locales"

    .line 59
    .line 60
    const/4 v5, 0x0

    .line 61
    invoke-interface {v3, v5, v4}, Lorg/xmlpull/v1/XmlPullParser;->getAttributeValue(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v1
    :try_end_2
    .catch Lorg/xmlpull/v1/XmlPullParserException; {:try_start_2 .. :try_end_2} :catch_0
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 65
    :cond_2
    if-eqz v2, :cond_3

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :catch_0
    :try_start_3
    const-string v3, "AppLocalesStorageHelper"

    .line 69
    .line 70
    const-string v4, "Reading app Locales : Unable to parse through file :androidx.appcompat.app.AppCompatDelegate.application_locales_record_file"

    .line 71
    .line 72
    invoke-static {v3, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 73
    .line 74
    .line 75
    if-eqz v2, :cond_3

    .line 76
    .line 77
    :goto_0
    :try_start_4
    invoke-virtual {v2}, Ljava/io/FileInputStream;->close()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 78
    .line 79
    .line 80
    :catch_1
    :cond_3
    :try_start_5
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    .line 81
    .line 82
    .line 83
    move-result v2

    .line 84
    if-eqz v2, :cond_4

    .line 85
    .line 86
    const-string v2, "androidx.appcompat.app.AppCompatDelegate.application_locales_record_file"

    .line 87
    .line 88
    invoke-virtual {p0, v2}, Landroid/content/Context;->deleteFile(Ljava/lang/String;)Z

    .line 89
    .line 90
    .line 91
    :cond_4
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 92
    return-object v1

    .line 93
    :catchall_0
    move-exception p0

    .line 94
    if-eqz v2, :cond_5

    .line 95
    .line 96
    :try_start_6
    invoke-virtual {v2}, Ljava/io/FileInputStream;->close()V
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_2
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 97
    .line 98
    .line 99
    :catch_2
    :cond_5
    :try_start_7
    throw p0

    .line 100
    :catch_3
    monitor-exit v0

    .line 101
    return-object v1

    .line 102
    :goto_1
    monitor-exit v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 103
    throw p0

    .line 104
    :catchall_1
    move-exception p0

    .line 105
    goto :goto_1
.end method

.method public static final d(Ljava/lang/String;)Ljava/lang/String;
    .locals 8

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, ":"

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {p0, v0, v1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v2, -0x1

    .line 12
    const/4 v3, 0x0

    .line 13
    if-eqz v0, :cond_a

    .line 14
    .line 15
    const-string v0, "["

    .line 16
    .line 17
    invoke-static {p0, v0, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    const-string v0, "]"

    .line 24
    .line 25
    invoke-static {p0, v0, v1}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    const/4 v4, 0x1

    .line 36
    sub-int/2addr v0, v4

    .line 37
    invoke-static {v4, v0, p0}, Llr;->a(IILjava/lang/String;)Ljava/net/InetAddress;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    goto :goto_0

    .line 42
    :cond_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    invoke-static {v1, v0, p0}, Llr;->a(IILjava/lang/String;)Ljava/net/InetAddress;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    :goto_0
    if-eqz v0, :cond_c

    .line 51
    .line 52
    invoke-virtual {v0}, Ljava/net/InetAddress;->getAddress()[B

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    array-length v5, v4

    .line 57
    const/4 v6, 0x4

    .line 58
    const/16 v7, 0x10

    .line 59
    .line 60
    if-ne v5, v7, :cond_8

    .line 61
    .line 62
    move p0, v1

    .line 63
    move v0, p0

    .line 64
    :goto_1
    array-length v3, v4

    .line 65
    if-ge p0, v3, :cond_3

    .line 66
    .line 67
    move v3, p0

    .line 68
    :goto_2
    if-ge v3, v7, :cond_1

    .line 69
    .line 70
    aget-byte v5, v4, v3

    .line 71
    .line 72
    if-nez v5, :cond_1

    .line 73
    .line 74
    add-int/lit8 v5, v3, 0x1

    .line 75
    .line 76
    aget-byte v5, v4, v5

    .line 77
    .line 78
    if-nez v5, :cond_1

    .line 79
    .line 80
    add-int/lit8 v3, v3, 0x2

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_1
    sub-int v5, v3, p0

    .line 84
    .line 85
    if-le v5, v0, :cond_2

    .line 86
    .line 87
    if-lt v5, v6, :cond_2

    .line 88
    .line 89
    move v2, p0

    .line 90
    move v0, v5

    .line 91
    :cond_2
    add-int/lit8 p0, v3, 0x2

    .line 92
    .line 93
    goto :goto_1

    .line 94
    :cond_3
    new-instance p0, Luk;

    .line 95
    .line 96
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 97
    .line 98
    .line 99
    :cond_4
    :goto_3
    array-length v3, v4

    .line 100
    if-ge v1, v3, :cond_7

    .line 101
    .line 102
    const/16 v3, 0x3a

    .line 103
    .line 104
    if-ne v1, v2, :cond_5

    .line 105
    .line 106
    invoke-virtual {p0, v3}, Luk;->U(I)V

    .line 107
    .line 108
    .line 109
    add-int/2addr v1, v0

    .line 110
    if-ne v1, v7, :cond_4

    .line 111
    .line 112
    invoke-virtual {p0, v3}, Luk;->U(I)V

    .line 113
    .line 114
    .line 115
    goto :goto_3

    .line 116
    :cond_5
    if-lez v1, :cond_6

    .line 117
    .line 118
    invoke-virtual {p0, v3}, Luk;->U(I)V

    .line 119
    .line 120
    .line 121
    :cond_6
    aget-byte v3, v4, v1

    .line 122
    .line 123
    sget-object v5, Lh43;->a:[B

    .line 124
    .line 125
    and-int/lit16 v3, v3, 0xff

    .line 126
    .line 127
    shl-int/lit8 v3, v3, 0x8

    .line 128
    .line 129
    add-int/lit8 v5, v1, 0x1

    .line 130
    .line 131
    aget-byte v5, v4, v5

    .line 132
    .line 133
    and-int/lit16 v5, v5, 0xff

    .line 134
    .line 135
    or-int/2addr v3, v5

    .line 136
    int-to-long v5, v3

    .line 137
    invoke-virtual {p0, v5, v6}, Luk;->j0(J)V

    .line 138
    .line 139
    .line 140
    add-int/lit8 v1, v1, 0x2

    .line 141
    .line 142
    goto :goto_3

    .line 143
    :cond_7
    invoke-virtual {p0}, Luk;->b0()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    return-object p0

    .line 148
    :cond_8
    array-length v1, v4

    .line 149
    if-ne v1, v6, :cond_9

    .line 150
    .line 151
    invoke-virtual {v0}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    return-object p0

    .line 156
    :cond_9
    const-string v0, "Invalid IPv6 address: \'"

    .line 157
    .line 158
    const/16 v1, 0x27

    .line 159
    .line 160
    invoke-static {v1, v0, p0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 165
    .line 166
    .line 167
    return-object v3

    .line 168
    :cond_a
    :try_start_0
    invoke-static {p0}, Ljava/net/IDN;->toASCII(Ljava/lang/String;)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object p0

    .line 172
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 173
    .line 174
    .line 175
    sget-object v0, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 176
    .line 177
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    invoke-virtual {p0, v0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-eqz v0, :cond_c

    .line 192
    .line 193
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 194
    .line 195
    .line 196
    move-result v0

    .line 197
    move v4, v1

    .line 198
    :goto_4
    if-ge v4, v0, :cond_b

    .line 199
    .line 200
    invoke-virtual {p0, v4}, Ljava/lang/String;->charAt(I)C

    .line 201
    .line 202
    .line 203
    move-result v5

    .line 204
    const/16 v6, 0x1f

    .line 205
    .line 206
    invoke-static {v5, v6}, Lag1;->g(II)I

    .line 207
    .line 208
    .line 209
    move-result v6

    .line 210
    if-lez v6, :cond_c

    .line 211
    .line 212
    const/16 v6, 0x7f

    .line 213
    .line 214
    invoke-static {v5, v6}, Lag1;->g(II)I

    .line 215
    .line 216
    .line 217
    move-result v6

    .line 218
    if-gez v6, :cond_c

    .line 219
    .line 220
    const-string v6, " #%/:?@[\\]"

    .line 221
    .line 222
    const/4 v7, 0x6

    .line 223
    invoke-static {v6, v5, v1, v7}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 224
    .line 225
    .line 226
    move-result v5
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 227
    if-ne v5, v2, :cond_c

    .line 228
    .line 229
    add-int/lit8 v4, v4, 0x1

    .line 230
    .line 231
    goto :goto_4

    .line 232
    :cond_b
    return-object p0

    .line 233
    :catch_0
    :cond_c
    return-object v3
.end method
