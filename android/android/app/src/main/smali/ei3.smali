.class public abstract Lei3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:La24;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, La24;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lei3;->a:La24;

    .line 7
    .line 8
    return-void
.end method

.method public static a(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Class;->getPackage()Ljava/lang/Package;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Package;->getName()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    :cond_0
    const-string v0, ""

    .line 14
    .line 15
    :cond_1
    invoke-virtual {p0}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    const/4 v3, 0x1

    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    add-int/2addr v2, v3

    .line 34
    invoke-virtual {v1, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    :cond_2
    const/16 v2, 0x5f

    .line 39
    .line 40
    const/16 v4, 0x2e

    .line 41
    .line 42
    invoke-virtual {v1, v4, v2}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    const-string v2, "_Impl"

    .line 50
    .line 51
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-nez v2, :cond_3

    .line 60
    .line 61
    move-object v0, v1

    .line 62
    goto :goto_0

    .line 63
    :cond_3
    new-instance v2, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    :goto_0
    invoke-virtual {p0}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-static {v0, v3, v2}, Ljava/lang/Class;->forName(Ljava/lang/String;ZLjava/lang/ClassLoader;)Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 90
    .line 91
    .line 92
    const/4 v2, 0x0

    .line 93
    invoke-virtual {v0, v2}, Ljava/lang/Class;->getDeclaredConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    invoke-virtual {v0, v2}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InstantiationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 101
    return-object p0

    .line 102
    :catch_0
    move-exception v0

    .line 103
    new-instance v1, Ljava/lang/RuntimeException;

    .line 104
    .line 105
    invoke-virtual {p0}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    new-instance v2, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    const-string v3, "Failed to create an instance of "

    .line 112
    .line 113
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    invoke-direct {v1, p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 124
    .line 125
    .line 126
    throw v1

    .line 127
    :catch_1
    move-exception v0

    .line 128
    new-instance v1, Ljava/lang/RuntimeException;

    .line 129
    .line 130
    invoke-virtual {p0}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    new-instance v2, Ljava/lang/StringBuilder;

    .line 135
    .line 136
    const-string v3, "Cannot access the constructor "

    .line 137
    .line 138
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    invoke-direct {v1, p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 149
    .line 150
    .line 151
    throw v1

    .line 152
    :catch_2
    move-exception v0

    .line 153
    new-instance v2, Ljava/lang/RuntimeException;

    .line 154
    .line 155
    invoke-virtual {p0}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    new-instance v3, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    const-string v4, "Cannot find implementation for "

    .line 162
    .line 163
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    const-string p0, ". "

    .line 170
    .line 171
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    const-string p0, " does not exist. Is Room annotation processor correctly configured?"

    .line 178
    .line 179
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    invoke-direct {v2, p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 187
    .line 188
    .line 189
    throw v2
.end method

.method public static b(Landroid/content/pm/PackageInfo;Ljava/io/File;)V
    .locals 2

    .line 1
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    const-string v1, "profileinstaller_profileWrittenFor_lastUpdateTime.dat"

    .line 4
    .line 5
    invoke-direct {v0, p1, v1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    :try_start_0
    new-instance p1, Ljava/io/DataOutputStream;

    .line 9
    .line 10
    new-instance v1, Ljava/io/FileOutputStream;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 13
    .line 14
    .line 15
    invoke-direct {p1, v1}, Ljava/io/DataOutputStream;-><init>(Ljava/io/OutputStream;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    :try_start_1
    iget-wide v0, p0, Landroid/content/pm/PackageInfo;->lastUpdateTime:J

    .line 19
    .line 20
    invoke-virtual {p1, v0, v1}, Ljava/io/DataOutputStream;->writeLong(J)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 21
    .line 22
    .line 23
    :try_start_2
    invoke-virtual {p1}, Ljava/io/OutputStream;->close()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    :try_start_3
    invoke-virtual {p1}, Ljava/io/OutputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :catchall_1
    move-exception p1

    .line 33
    :try_start_4
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 34
    .line 35
    .line 36
    :goto_0
    throw p0
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 37
    :catch_0
    return-void
.end method

.method public static c(Landroid/content/Context;Ljava/util/concurrent/Executor;Lr62;Z)V
    .locals 18

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v5, p2

    .line 4
    .line 5
    invoke-virtual {v1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-virtual {v0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    new-instance v0, Ljava/io/File;

    .line 22
    .line 23
    iget-object v3, v3, Landroid/content/pm/ApplicationInfo;->sourceDir:Ljava/lang/String;

    .line 24
    .line 25
    invoke-direct {v0, v3}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v6

    .line 32
    invoke-virtual {v1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    const/4 v8, 0x7

    .line 37
    const/4 v9, 0x0

    .line 38
    :try_start_0
    invoke-virtual {v0, v2, v9}, Landroid/content/pm/PackageManager;->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;

    .line 39
    .line 40
    .line 41
    move-result-object v10
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_12

    .line 42
    invoke-virtual {v1}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 43
    .line 44
    .line 45
    move-result-object v11

    .line 46
    const-string v3, "ProfileInstaller"

    .line 47
    .line 48
    const/4 v12, 0x0

    .line 49
    if-nez p3, :cond_3

    .line 50
    .line 51
    new-instance v0, Ljava/io/File;

    .line 52
    .line 53
    const-string v7, "profileinstaller_profileWrittenFor_lastUpdateTime.dat"

    .line 54
    .line 55
    invoke-direct {v0, v11, v7}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 59
    .line 60
    .line 61
    move-result v7

    .line 62
    if-eqz v7, :cond_1

    .line 63
    .line 64
    :try_start_1
    new-instance v7, Ljava/io/DataInputStream;

    .line 65
    .line 66
    new-instance v14, Ljava/io/FileInputStream;

    .line 67
    .line 68
    invoke-direct {v14, v0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 69
    .line 70
    .line 71
    invoke-direct {v7, v14}, Ljava/io/DataInputStream;-><init>(Ljava/io/InputStream;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 72
    .line 73
    .line 74
    :try_start_2
    invoke-virtual {v7}, Ljava/io/DataInputStream;->readLong()J

    .line 75
    .line 76
    .line 77
    move-result-wide v14
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 78
    :try_start_3
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_0

    .line 79
    .line 80
    .line 81
    move-wide/from16 v16, v14

    .line 82
    .line 83
    iget-wide v13, v10, Landroid/content/pm/PackageInfo;->lastUpdateTime:J

    .line 84
    .line 85
    cmp-long v0, v16, v13

    .line 86
    .line 87
    if-nez v0, :cond_0

    .line 88
    .line 89
    const/4 v0, 0x1

    .line 90
    goto :goto_0

    .line 91
    :cond_0
    move v0, v9

    .line 92
    :goto_0
    if-eqz v0, :cond_2

    .line 93
    .line 94
    const/4 v7, 0x2

    .line 95
    invoke-interface {v5, v7, v12}, Lr62;->k(ILjava/io/Serializable;)V

    .line 96
    .line 97
    .line 98
    goto :goto_2

    .line 99
    :catchall_0
    move-exception v0

    .line 100
    move-object v13, v0

    .line 101
    :try_start_4
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :catchall_1
    move-exception v0

    .line 106
    :try_start_5
    invoke-virtual {v13, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 107
    .line 108
    .line 109
    :goto_1
    throw v13
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0

    .line 110
    :catch_0
    :cond_1
    move v0, v9

    .line 111
    :cond_2
    :goto_2
    if-eqz v0, :cond_3

    .line 112
    .line 113
    new-instance v0, Ljava/lang/StringBuilder;

    .line 114
    .line 115
    const-string v2, "Skipping profile installation for "

    .line 116
    .line 117
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v2

    .line 124
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 132
    .line 133
    .line 134
    invoke-static {v1, v9}, Lt62;->c(Landroid/content/Context;Z)V

    .line 135
    .line 136
    .line 137
    goto/16 :goto_2a

    .line 138
    .line 139
    :cond_3
    new-instance v0, Ljava/lang/StringBuilder;

    .line 140
    .line 141
    const-string v7, "Installing profile for "

    .line 142
    .line 143
    invoke-direct {v0, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object v7

    .line 150
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 158
    .line 159
    .line 160
    new-instance v7, Ljava/io/File;

    .line 161
    .line 162
    new-instance v0, Ljava/io/File;

    .line 163
    .line 164
    const-string v3, "/data/misc/profiles/cur/0"

    .line 165
    .line 166
    invoke-direct {v0, v3, v2}, Ljava/io/File;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    const-string v2, "primary.prof"

    .line 170
    .line 171
    invoke-direct {v7, v0, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    new-instance v2, Lre0;

    .line 175
    .line 176
    const-string v0, "dexopt/baseline.prof"

    .line 177
    .line 178
    move-object v3, v4

    .line 179
    move-object/from16 v4, p1

    .line 180
    .line 181
    invoke-direct/range {v2 .. v7}, Lre0;-><init>(Landroid/content/res/AssetManager;Ljava/util/concurrent/Executor;Lr62;Ljava/lang/String;Ljava/io/File;)V

    .line 182
    .line 183
    .line 184
    iget-object v4, v2, Lre0;->c:[B

    .line 185
    .line 186
    if-nez v4, :cond_4

    .line 187
    .line 188
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 189
    .line 190
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    const/4 v3, 0x3

    .line 195
    invoke-virtual {v2, v3, v0}, Lre0;->b(ILjava/io/Serializable;)V

    .line 196
    .line 197
    .line 198
    :goto_3
    const/4 v7, 0x1

    .line 199
    goto/16 :goto_27

    .line 200
    .line 201
    :cond_4
    invoke-virtual {v7}, Ljava/io/File;->exists()Z

    .line 202
    .line 203
    .line 204
    move-result v6

    .line 205
    const/4 v13, 0x4

    .line 206
    if-eqz v6, :cond_5

    .line 207
    .line 208
    invoke-virtual {v7}, Ljava/io/File;->canWrite()Z

    .line 209
    .line 210
    .line 211
    move-result v6

    .line 212
    if-nez v6, :cond_6

    .line 213
    .line 214
    invoke-virtual {v2, v13, v12}, Lre0;->b(ILjava/io/Serializable;)V

    .line 215
    .line 216
    .line 217
    goto :goto_3

    .line 218
    :cond_5
    :try_start_6
    invoke-virtual {v7}, Ljava/io/File;->createNewFile()Z

    .line 219
    .line 220
    .line 221
    move-result v6

    .line 222
    if-nez v6, :cond_6

    .line 223
    .line 224
    invoke-virtual {v2, v13, v12}, Lre0;->b(ILjava/io/Serializable;)V
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_11

    .line 225
    .line 226
    .line 227
    goto :goto_3

    .line 228
    :cond_6
    const/4 v6, 0x1

    .line 229
    iput-boolean v6, v2, Lre0;->f:Z

    .line 230
    .line 231
    const/4 v6, 0x6

    .line 232
    :try_start_7
    invoke-virtual {v2, v3, v0}, Lre0;->a(Landroid/content/res/AssetManager;Ljava/lang/String;)Ljava/io/FileInputStream;

    .line 233
    .line 234
    .line 235
    move-result-object v0
    :try_end_7
    .catch Ljava/io/FileNotFoundException; {:try_start_7 .. :try_end_7} :catch_2
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_1

    .line 236
    move-object v7, v0

    .line 237
    goto :goto_5

    .line 238
    :catch_1
    move-exception v0

    .line 239
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 240
    .line 241
    .line 242
    goto :goto_4

    .line 243
    :catch_2
    move-exception v0

    .line 244
    invoke-interface {v5, v6, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 245
    .line 246
    .line 247
    :goto_4
    move-object v7, v12

    .line 248
    :goto_5
    const-string v14, "Invalid magic"

    .line 249
    .line 250
    sget-object v15, Lfi3;->a:[B

    .line 251
    .line 252
    const/16 v6, 0x8

    .line 253
    .line 254
    if-eqz v7, :cond_8

    .line 255
    .line 256
    :try_start_8
    invoke-static {v7, v13}, Le04;->b(Ljava/io/InputStream;I)[B

    .line 257
    .line 258
    .line 259
    move-result-object v0

    .line 260
    invoke-static {v15, v0}, Ljava/util/Arrays;->equals([B[B)Z

    .line 261
    .line 262
    .line 263
    move-result v0

    .line 264
    if-eqz v0, :cond_7

    .line 265
    .line 266
    invoke-static {v7, v13}, Le04;->b(Ljava/io/InputStream;I)[B

    .line 267
    .line 268
    .line 269
    move-result-object v0

    .line 270
    iget-object v9, v2, Lre0;->e:Ljava/lang/String;

    .line 271
    .line 272
    invoke-static {v7, v0, v9}, Lfi3;->h(Ljava/io/FileInputStream;[BLjava/lang/String;)[Lze0;

    .line 273
    .line 274
    .line 275
    move-result-object v9
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_5
    .catch Ljava/lang/IllegalStateException; {:try_start_8 .. :try_end_8} :catch_4
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 276
    :try_start_9
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V
    :try_end_9
    .catch Ljava/io/IOException; {:try_start_9 .. :try_end_9} :catch_3

    .line 277
    .line 278
    .line 279
    goto :goto_9

    .line 280
    :catch_3
    move-exception v0

    .line 281
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 282
    .line 283
    .line 284
    goto :goto_9

    .line 285
    :cond_7
    :try_start_a
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 286
    .line 287
    invoke-direct {v0, v14}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    throw v0
    :try_end_a
    .catch Ljava/io/IOException; {:try_start_a .. :try_end_a} :catch_5
    .catch Ljava/lang/IllegalStateException; {:try_start_a .. :try_end_a} :catch_4
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 291
    :goto_6
    move-object v1, v0

    .line 292
    goto :goto_a

    .line 293
    :catch_4
    move-exception v0

    .line 294
    :try_start_b
    invoke-interface {v5, v6, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 295
    .line 296
    .line 297
    goto :goto_7

    .line 298
    :catch_5
    move-exception v0

    .line 299
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_2

    .line 300
    .line 301
    .line 302
    :goto_7
    :try_start_c
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V
    :try_end_c
    .catch Ljava/io/IOException; {:try_start_c .. :try_end_c} :catch_6

    .line 303
    .line 304
    .line 305
    goto :goto_8

    .line 306
    :catch_6
    move-exception v0

    .line 307
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 308
    .line 309
    .line 310
    :goto_8
    move-object v9, v12

    .line 311
    :goto_9
    iput-object v9, v2, Lre0;->g:[Lze0;

    .line 312
    .line 313
    goto :goto_c

    .line 314
    :catchall_2
    move-exception v0

    .line 315
    goto :goto_6

    .line 316
    :goto_a
    :try_start_d
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V
    :try_end_d
    .catch Ljava/io/IOException; {:try_start_d .. :try_end_d} :catch_7

    .line 317
    .line 318
    .line 319
    goto :goto_b

    .line 320
    :catch_7
    move-exception v0

    .line 321
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 322
    .line 323
    .line 324
    :goto_b
    throw v1

    .line 325
    :cond_8
    :goto_c
    iget-object v0, v2, Lre0;->g:[Lze0;

    .line 326
    .line 327
    if-eqz v0, :cond_d

    .line 328
    .line 329
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 330
    .line 331
    const/16 v9, 0x1f

    .line 332
    .line 333
    if-ge v7, v9, :cond_9

    .line 334
    .line 335
    const/16 v9, 0x18

    .line 336
    .line 337
    if-eq v7, v9, :cond_9

    .line 338
    .line 339
    const/16 v9, 0x19

    .line 340
    .line 341
    if-ne v7, v9, :cond_d

    .line 342
    .line 343
    :cond_9
    :try_start_e
    const-string v7, "dexopt/baseline.profm"

    .line 344
    .line 345
    invoke-virtual {v2, v3, v7}, Lre0;->a(Landroid/content/res/AssetManager;Ljava/lang/String;)Ljava/io/FileInputStream;

    .line 346
    .line 347
    .line 348
    move-result-object v3
    :try_end_e
    .catch Ljava/io/FileNotFoundException; {:try_start_e .. :try_end_e} :catch_a
    .catch Ljava/io/IOException; {:try_start_e .. :try_end_e} :catch_9
    .catch Ljava/lang/IllegalStateException; {:try_start_e .. :try_end_e} :catch_8

    .line 349
    if-eqz v3, :cond_b

    .line 350
    .line 351
    :try_start_f
    sget-object v7, Lfi3;->b:[B

    .line 352
    .line 353
    invoke-static {v3, v13}, Le04;->b(Ljava/io/InputStream;I)[B

    .line 354
    .line 355
    .line 356
    move-result-object v9

    .line 357
    invoke-static {v7, v9}, Ljava/util/Arrays;->equals([B[B)Z

    .line 358
    .line 359
    .line 360
    move-result v7

    .line 361
    if-eqz v7, :cond_a

    .line 362
    .line 363
    invoke-static {v3, v13}, Le04;->b(Ljava/io/InputStream;I)[B

    .line 364
    .line 365
    .line 366
    move-result-object v7

    .line 367
    invoke-static {v3, v7, v4, v0}, Lfi3;->e(Ljava/io/FileInputStream;[B[B[Lze0;)[Lze0;

    .line 368
    .line 369
    .line 370
    move-result-object v0

    .line 371
    iput-object v0, v2, Lre0;->g:[Lze0;
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_3

    .line 372
    .line 373
    :try_start_10
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_10
    .catch Ljava/io/FileNotFoundException; {:try_start_10 .. :try_end_10} :catch_a
    .catch Ljava/io/IOException; {:try_start_10 .. :try_end_10} :catch_9
    .catch Ljava/lang/IllegalStateException; {:try_start_10 .. :try_end_10} :catch_8

    .line 374
    .line 375
    .line 376
    move-object v0, v2

    .line 377
    goto :goto_11

    .line 378
    :cond_a
    :try_start_11
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 379
    .line 380
    invoke-direct {v0, v14}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 381
    .line 382
    .line 383
    throw v0
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_3

    .line 384
    :goto_d
    move-object v4, v0

    .line 385
    goto :goto_e

    .line 386
    :catchall_3
    move-exception v0

    .line 387
    goto :goto_d

    .line 388
    :goto_e
    :try_start_12
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_4

    .line 389
    .line 390
    .line 391
    goto :goto_f

    .line 392
    :catchall_4
    move-exception v0

    .line 393
    :try_start_13
    invoke-virtual {v4, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 394
    .line 395
    .line 396
    :goto_f
    throw v4

    .line 397
    :cond_b
    if-eqz v3, :cond_c

    .line 398
    .line 399
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_13
    .catch Ljava/io/FileNotFoundException; {:try_start_13 .. :try_end_13} :catch_a
    .catch Ljava/io/IOException; {:try_start_13 .. :try_end_13} :catch_9
    .catch Ljava/lang/IllegalStateException; {:try_start_13 .. :try_end_13} :catch_8

    .line 400
    .line 401
    .line 402
    goto :goto_10

    .line 403
    :catch_8
    move-exception v0

    .line 404
    iput-object v12, v2, Lre0;->g:[Lze0;

    .line 405
    .line 406
    invoke-interface {v5, v6, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 407
    .line 408
    .line 409
    goto :goto_10

    .line 410
    :catch_9
    move-exception v0

    .line 411
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 412
    .line 413
    .line 414
    goto :goto_10

    .line 415
    :catch_a
    move-exception v0

    .line 416
    const/16 v3, 0x9

    .line 417
    .line 418
    invoke-interface {v5, v3, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 419
    .line 420
    .line 421
    :cond_c
    :goto_10
    move-object v0, v12

    .line 422
    :goto_11
    if-eqz v0, :cond_d

    .line 423
    .line 424
    move-object v2, v0

    .line 425
    :cond_d
    iget-object v3, v2, Lre0;->b:Lr62;

    .line 426
    .line 427
    iget-object v0, v2, Lre0;->g:[Lze0;

    .line 428
    .line 429
    iget-object v4, v2, Lre0;->c:[B

    .line 430
    .line 431
    const-string v5, "This device doesn\'t support aot. Did you call deviceSupportsAotProfile()?"

    .line 432
    .line 433
    if-eqz v0, :cond_10

    .line 434
    .line 435
    if-eqz v4, :cond_10

    .line 436
    .line 437
    iget-boolean v7, v2, Lre0;->f:Z

    .line 438
    .line 439
    if-eqz v7, :cond_f

    .line 440
    .line 441
    :try_start_14
    new-instance v7, Ljava/io/ByteArrayOutputStream;

    .line 442
    .line 443
    invoke-direct {v7}, Ljava/io/ByteArrayOutputStream;-><init>()V
    :try_end_14
    .catch Ljava/io/IOException; {:try_start_14 .. :try_end_14} :catch_c
    .catch Ljava/lang/IllegalStateException; {:try_start_14 .. :try_end_14} :catch_b

    .line 444
    .line 445
    .line 446
    :try_start_15
    invoke-virtual {v7, v15}, Ljava/io/OutputStream;->write([B)V

    .line 447
    .line 448
    .line 449
    invoke-virtual {v7, v4}, Ljava/io/OutputStream;->write([B)V

    .line 450
    .line 451
    .line 452
    invoke-static {v7, v4, v0}, Lfi3;->j(Ljava/io/ByteArrayOutputStream;[B[Lze0;)Z

    .line 453
    .line 454
    .line 455
    move-result v0

    .line 456
    if-nez v0, :cond_e

    .line 457
    .line 458
    const/4 v0, 0x5

    .line 459
    invoke-interface {v3, v0, v12}, Lr62;->k(ILjava/io/Serializable;)V

    .line 460
    .line 461
    .line 462
    iput-object v12, v2, Lre0;->g:[Lze0;
    :try_end_15
    .catchall {:try_start_15 .. :try_end_15} :catchall_5

    .line 463
    .line 464
    :try_start_16
    invoke-virtual {v7}, Ljava/io/ByteArrayOutputStream;->close()V
    :try_end_16
    .catch Ljava/io/IOException; {:try_start_16 .. :try_end_16} :catch_c
    .catch Ljava/lang/IllegalStateException; {:try_start_16 .. :try_end_16} :catch_b

    .line 465
    .line 466
    .line 467
    goto :goto_14

    .line 468
    :cond_e
    :try_start_17
    invoke-virtual {v7}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 469
    .line 470
    .line 471
    move-result-object v0

    .line 472
    iput-object v0, v2, Lre0;->h:[B
    :try_end_17
    .catchall {:try_start_17 .. :try_end_17} :catchall_5

    .line 473
    .line 474
    :try_start_18
    invoke-virtual {v7}, Ljava/io/ByteArrayOutputStream;->close()V
    :try_end_18
    .catch Ljava/io/IOException; {:try_start_18 .. :try_end_18} :catch_c
    .catch Ljava/lang/IllegalStateException; {:try_start_18 .. :try_end_18} :catch_b

    .line 475
    .line 476
    .line 477
    goto :goto_13

    .line 478
    :catchall_5
    move-exception v0

    .line 479
    move-object v4, v0

    .line 480
    :try_start_19
    invoke-virtual {v7}, Ljava/io/ByteArrayOutputStream;->close()V
    :try_end_19
    .catchall {:try_start_19 .. :try_end_19} :catchall_6

    .line 481
    .line 482
    .line 483
    goto :goto_12

    .line 484
    :catchall_6
    move-exception v0

    .line 485
    :try_start_1a
    invoke-virtual {v4, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 486
    .line 487
    .line 488
    :goto_12
    throw v4
    :try_end_1a
    .catch Ljava/io/IOException; {:try_start_1a .. :try_end_1a} :catch_c
    .catch Ljava/lang/IllegalStateException; {:try_start_1a .. :try_end_1a} :catch_b

    .line 489
    :catch_b
    move-exception v0

    .line 490
    invoke-interface {v3, v6, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 491
    .line 492
    .line 493
    goto :goto_13

    .line 494
    :catch_c
    move-exception v0

    .line 495
    invoke-interface {v3, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 496
    .line 497
    .line 498
    :goto_13
    iput-object v12, v2, Lre0;->g:[Lze0;

    .line 499
    .line 500
    goto :goto_14

    .line 501
    :cond_f
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 502
    .line 503
    .line 504
    return-void

    .line 505
    :cond_10
    :goto_14
    iget-object v0, v2, Lre0;->h:[B

    .line 506
    .line 507
    if-nez v0, :cond_11

    .line 508
    .line 509
    const/4 v6, 0x0

    .line 510
    const/4 v7, 0x1

    .line 511
    goto/16 :goto_26

    .line 512
    .line 513
    :cond_11
    iget-boolean v3, v2, Lre0;->f:Z

    .line 514
    .line 515
    if-eqz v3, :cond_17

    .line 516
    .line 517
    :try_start_1b
    new-instance v3, Ljava/io/ByteArrayInputStream;

    .line 518
    .line 519
    invoke-direct {v3, v0}, Ljava/io/ByteArrayInputStream;-><init>([B)V
    :try_end_1b
    .catch Ljava/io/FileNotFoundException; {:try_start_1b .. :try_end_1b} :catch_10
    .catch Ljava/io/IOException; {:try_start_1b .. :try_end_1b} :catch_f
    .catchall {:try_start_1b .. :try_end_1b} :catchall_13

    .line 520
    .line 521
    .line 522
    :try_start_1c
    new-instance v4, Ljava/io/FileOutputStream;

    .line 523
    .line 524
    iget-object v0, v2, Lre0;->d:Ljava/io/File;

    .line 525
    .line 526
    invoke-direct {v4, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_1c
    .catchall {:try_start_1c .. :try_end_1c} :catchall_11

    .line 527
    .line 528
    .line 529
    :try_start_1d
    invoke-virtual {v4}, Ljava/io/FileOutputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 530
    .line 531
    .line 532
    move-result-object v5
    :try_end_1d
    .catchall {:try_start_1d .. :try_end_1d} :catchall_e

    .line 533
    :try_start_1e
    invoke-virtual {v5}, Ljava/nio/channels/FileChannel;->tryLock()Ljava/nio/channels/FileLock;

    .line 534
    .line 535
    .line 536
    move-result-object v6
    :try_end_1e
    .catchall {:try_start_1e .. :try_end_1e} :catchall_b

    .line 537
    if-eqz v6, :cond_13

    .line 538
    .line 539
    :try_start_1f
    invoke-virtual {v6}, Ljava/nio/channels/FileLock;->isValid()Z

    .line 540
    .line 541
    .line 542
    move-result v0

    .line 543
    if-eqz v0, :cond_13

    .line 544
    .line 545
    const/16 v0, 0x200

    .line 546
    .line 547
    new-array v0, v0, [B

    .line 548
    .line 549
    :goto_15
    invoke-virtual {v3, v0}, Ljava/io/InputStream;->read([B)I

    .line 550
    .line 551
    .line 552
    move-result v7

    .line 553
    if-lez v7, :cond_12

    .line 554
    .line 555
    const/4 v9, 0x0

    .line 556
    invoke-virtual {v4, v0, v9, v7}, Ljava/io/OutputStream;->write([BII)V
    :try_end_1f
    .catchall {:try_start_1f .. :try_end_1f} :catchall_8

    .line 557
    .line 558
    .line 559
    goto :goto_15

    .line 560
    :cond_12
    const/4 v7, 0x1

    .line 561
    :try_start_20
    invoke-virtual {v2, v7, v12}, Lre0;->b(ILjava/io/Serializable;)V
    :try_end_20
    .catchall {:try_start_20 .. :try_end_20} :catchall_7

    .line 562
    .line 563
    .line 564
    :try_start_21
    invoke-virtual {v6}, Ljava/nio/channels/FileLock;->close()V
    :try_end_21
    .catchall {:try_start_21 .. :try_end_21} :catchall_a

    .line 565
    .line 566
    .line 567
    :try_start_22
    invoke-virtual {v5}, Ljava/nio/channels/spi/AbstractInterruptibleChannel;->close()V
    :try_end_22
    .catchall {:try_start_22 .. :try_end_22} :catchall_d

    .line 568
    .line 569
    .line 570
    :try_start_23
    invoke-virtual {v4}, Ljava/io/FileOutputStream;->close()V
    :try_end_23
    .catchall {:try_start_23 .. :try_end_23} :catchall_10

    .line 571
    .line 572
    .line 573
    :try_start_24
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_24
    .catch Ljava/io/FileNotFoundException; {:try_start_24 .. :try_end_24} :catch_e
    .catch Ljava/io/IOException; {:try_start_24 .. :try_end_24} :catch_d
    .catchall {:try_start_24 .. :try_end_24} :catchall_13

    .line 574
    .line 575
    .line 576
    iput-object v12, v2, Lre0;->h:[B

    .line 577
    .line 578
    iput-object v12, v2, Lre0;->g:[Lze0;

    .line 579
    .line 580
    move v6, v7

    .line 581
    goto/16 :goto_26

    .line 582
    .line 583
    :catchall_7
    move-exception v0

    .line 584
    :goto_16
    move-object v9, v0

    .line 585
    goto :goto_17

    .line 586
    :catchall_8
    move-exception v0

    .line 587
    const/4 v7, 0x1

    .line 588
    goto :goto_16

    .line 589
    :cond_13
    const/4 v7, 0x1

    .line 590
    :try_start_25
    new-instance v0, Ljava/io/IOException;

    .line 591
    .line 592
    const-string v9, "Unable to acquire a lock on the underlying file channel."

    .line 593
    .line 594
    invoke-direct {v0, v9}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 595
    .line 596
    .line 597
    throw v0
    :try_end_25
    .catchall {:try_start_25 .. :try_end_25} :catchall_7

    .line 598
    :goto_17
    if-eqz v6, :cond_14

    .line 599
    .line 600
    :try_start_26
    invoke-virtual {v6}, Ljava/nio/channels/FileLock;->close()V
    :try_end_26
    .catchall {:try_start_26 .. :try_end_26} :catchall_9

    .line 601
    .line 602
    .line 603
    goto :goto_18

    .line 604
    :catchall_9
    move-exception v0

    .line 605
    :try_start_27
    invoke-virtual {v9, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 606
    .line 607
    .line 608
    :cond_14
    :goto_18
    throw v9
    :try_end_27
    .catchall {:try_start_27 .. :try_end_27} :catchall_a

    .line 609
    :catchall_a
    move-exception v0

    .line 610
    :goto_19
    move-object v6, v0

    .line 611
    goto :goto_1a

    .line 612
    :catchall_b
    move-exception v0

    .line 613
    const/4 v7, 0x1

    .line 614
    goto :goto_19

    .line 615
    :goto_1a
    if-eqz v5, :cond_15

    .line 616
    .line 617
    :try_start_28
    invoke-virtual {v5}, Ljava/nio/channels/spi/AbstractInterruptibleChannel;->close()V
    :try_end_28
    .catchall {:try_start_28 .. :try_end_28} :catchall_c

    .line 618
    .line 619
    .line 620
    goto :goto_1b

    .line 621
    :catchall_c
    move-exception v0

    .line 622
    :try_start_29
    invoke-virtual {v6, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 623
    .line 624
    .line 625
    :cond_15
    :goto_1b
    throw v6
    :try_end_29
    .catchall {:try_start_29 .. :try_end_29} :catchall_d

    .line 626
    :catchall_d
    move-exception v0

    .line 627
    :goto_1c
    move-object v5, v0

    .line 628
    goto :goto_1d

    .line 629
    :catchall_e
    move-exception v0

    .line 630
    const/4 v7, 0x1

    .line 631
    goto :goto_1c

    .line 632
    :goto_1d
    :try_start_2a
    invoke-virtual {v4}, Ljava/io/FileOutputStream;->close()V
    :try_end_2a
    .catchall {:try_start_2a .. :try_end_2a} :catchall_f

    .line 633
    .line 634
    .line 635
    goto :goto_1e

    .line 636
    :catchall_f
    move-exception v0

    .line 637
    :try_start_2b
    invoke-virtual {v5, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 638
    .line 639
    .line 640
    :goto_1e
    throw v5
    :try_end_2b
    .catchall {:try_start_2b .. :try_end_2b} :catchall_10

    .line 641
    :catchall_10
    move-exception v0

    .line 642
    :goto_1f
    move-object v4, v0

    .line 643
    goto :goto_20

    .line 644
    :catchall_11
    move-exception v0

    .line 645
    const/4 v7, 0x1

    .line 646
    goto :goto_1f

    .line 647
    :goto_20
    :try_start_2c
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_2c
    .catchall {:try_start_2c .. :try_end_2c} :catchall_12

    .line 648
    .line 649
    .line 650
    goto :goto_21

    .line 651
    :catchall_12
    move-exception v0

    .line 652
    :try_start_2d
    invoke-virtual {v4, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 653
    .line 654
    .line 655
    :goto_21
    throw v4
    :try_end_2d
    .catch Ljava/io/FileNotFoundException; {:try_start_2d .. :try_end_2d} :catch_e
    .catch Ljava/io/IOException; {:try_start_2d .. :try_end_2d} :catch_d
    .catchall {:try_start_2d .. :try_end_2d} :catchall_13

    .line 656
    :catch_d
    move-exception v0

    .line 657
    goto :goto_23

    .line 658
    :catch_e
    move-exception v0

    .line 659
    :goto_22
    const/4 v3, 0x6

    .line 660
    goto :goto_24

    .line 661
    :catch_f
    move-exception v0

    .line 662
    const/4 v7, 0x1

    .line 663
    :goto_23
    :try_start_2e
    invoke-virtual {v2, v8, v0}, Lre0;->b(ILjava/io/Serializable;)V

    .line 664
    .line 665
    .line 666
    goto :goto_25

    .line 667
    :catch_10
    move-exception v0

    .line 668
    const/4 v7, 0x1

    .line 669
    goto :goto_22

    .line 670
    :goto_24
    invoke-virtual {v2, v3, v0}, Lre0;->b(ILjava/io/Serializable;)V
    :try_end_2e
    .catchall {:try_start_2e .. :try_end_2e} :catchall_13

    .line 671
    .line 672
    .line 673
    :goto_25
    iput-object v12, v2, Lre0;->h:[B

    .line 674
    .line 675
    iput-object v12, v2, Lre0;->g:[Lze0;

    .line 676
    .line 677
    const/4 v6, 0x0

    .line 678
    :goto_26
    if-eqz v6, :cond_16

    .line 679
    .line 680
    invoke-static {v10, v11}, Lei3;->b(Landroid/content/pm/PackageInfo;Ljava/io/File;)V

    .line 681
    .line 682
    .line 683
    :cond_16
    move v9, v6

    .line 684
    goto :goto_28

    .line 685
    :catchall_13
    move-exception v0

    .line 686
    iput-object v12, v2, Lre0;->h:[B

    .line 687
    .line 688
    iput-object v12, v2, Lre0;->g:[Lze0;

    .line 689
    .line 690
    throw v0

    .line 691
    :cond_17
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 692
    .line 693
    .line 694
    return-void

    .line 695
    :catch_11
    const/4 v7, 0x1

    .line 696
    invoke-virtual {v2, v13, v12}, Lre0;->b(ILjava/io/Serializable;)V

    .line 697
    .line 698
    .line 699
    :goto_27
    const/4 v9, 0x0

    .line 700
    :goto_28
    if-eqz v9, :cond_18

    .line 701
    .line 702
    if-eqz p3, :cond_18

    .line 703
    .line 704
    move v9, v7

    .line 705
    goto :goto_29

    .line 706
    :cond_18
    const/4 v9, 0x0

    .line 707
    :goto_29
    invoke-static {v1, v9}, Lt62;->c(Landroid/content/Context;Z)V

    .line 708
    .line 709
    .line 710
    :goto_2a
    return-void

    .line 711
    :catch_12
    move-exception v0

    .line 712
    invoke-interface {v5, v8, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 713
    .line 714
    .line 715
    const/4 v9, 0x0

    .line 716
    invoke-static {v1, v9}, Lt62;->c(Landroid/content/Context;Z)V

    .line 717
    .line 718
    .line 719
    return-void
.end method
