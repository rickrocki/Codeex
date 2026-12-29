.class public final Lcom/dsh/mobile/KeepAliveConfigStore;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/KeepAliveConfigStore$Cached;
    }
.end annotation


# static fields
.field private static final ANDROID_KEYSTORE:Ljava/lang/String; = "AndroidKeyStore"

.field public static final INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

.field private static final IV_BYTES:I = 0xc

.field private static final KEY_ALIAS:Ljava/lang/String; = "dsh.keepalive.config.v1"

.field private static final PREFS:Ljava/lang/String; = "dsh_keepalive"

.field private static final PREF_CONFIG:Ljava/lang/String; = "dsh.keepalive.config.v1"

.field private static final PREF_QUOTA_STOPPED_AT:Ljava/lang/String; = "dsh.keepalive.quota_stopped_at.v1"

.field private static final QUOTA_WINDOW_MS:J = 0x5265c00L

.field private static final TAG:Ljava/lang/String; = "DSH-TaskMonitor"

.field private static final TAG_BITS:I = 0x80

.field private static final TRANSFORMATION:Ljava/lang/String; = "AES/GCM/NoPadding"

.field private static volatile appContext:Landroid/content/Context;

.field private static volatile cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

.field private static draining:Z

.field private static final io:Ljava/util/concurrent/ExecutorService;

.field private static pendingClear:Z

.field private static pendingRaw:Ljava/lang/String;

.field private static final writeLock:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/KeepAliveConfigStore;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 7
    .line 8
    new-instance v0, Ln2;

    .line 9
    .line 10
    const/4 v1, 0x2

    .line 11
    invoke-direct {v0, v1}, Ln2;-><init>(B)V

    .line 12
    .line 13
    .line 14
    invoke-static {v0}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    sput-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->io:Ljava/util/concurrent/ExecutorService;

    .line 19
    .line 20
    new-instance v0, Ljava/lang/Object;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    sput-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->writeLock:Ljava/lang/Object;

    .line 26
    .line 27
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/KeepAliveConfigStore;->enqueueClear$lambda$1()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/KeepAliveConfigStore;->save$lambda$1()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static {p1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->loadAsync$lambda$1$0(Lkotlin/jvm/functions/Function1;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Landroid/content/Context;Landroid/os/Handler;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->loadAsync$lambda$1(Landroid/content/Context;Landroid/os/Handler;Lkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final drainWrites()V
    .locals 4

    .line 1
    :cond_0
    :goto_0
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->writeLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingRaw:Ljava/lang/String;

    .line 5
    .line 6
    sget-boolean v2, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingClear:Z

    .line 7
    .line 8
    const/4 v3, 0x0

    .line 9
    sput-object v3, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingRaw:Ljava/lang/String;

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    sput-boolean v3, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingClear:Z

    .line 13
    .line 14
    if-nez v1, :cond_1

    .line 15
    .line 16
    if-nez v2, :cond_1

    .line 17
    .line 18
    sput-boolean v3, Lcom/dsh/mobile/KeepAliveConfigStore;->draining:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    .line 20
    monitor-exit v0

    .line 21
    return-void

    .line 22
    :cond_1
    monitor-exit v0

    .line 23
    if-eqz v2, :cond_2

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->removeConfig()V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_2
    if-eqz v1, :cond_0

    .line 30
    .line 31
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 32
    .line 33
    invoke-direct {v0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore;->writeConfig(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0
.end method

.method public static synthetic e(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->io$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final enqueueClear()V
    .locals 2

    .line 1
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->writeLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    const/4 v0, 0x0

    .line 5
    :try_start_0
    sput-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingRaw:Ljava/lang/String;

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    sput-boolean v0, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingClear:Z

    .line 9
    .line 10
    sget-boolean v1, Lcom/dsh/mobile/KeepAliveConfigStore;->draining:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    monitor-exit p0

    .line 15
    return-void

    .line 16
    :cond_0
    :try_start_1
    sput-boolean v0, Lcom/dsh/mobile/KeepAliveConfigStore;->draining:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    .line 18
    monitor-exit p0

    .line 19
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->io:Ljava/util/concurrent/ExecutorService;

    .line 20
    .line 21
    new-instance v1, Lsc0;

    .line 22
    .line 23
    invoke-direct {v1, v0}, Lsc0;-><init>(B)V

    .line 24
    .line 25
    .line 26
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :catchall_0
    move-exception v0

    .line 31
    monitor-exit p0

    .line 32
    throw v0
.end method

.method private static final enqueueClear$lambda$1()V
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/KeepAliveConfigStore;->drainWrites()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private static final io$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-keepalive-config-io"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private static final loadAsync$lambda$1(Landroid/content/Context;Landroid/os/Handler;Lkotlin/jvm/functions/Function1;)V
    .locals 2

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->readConfig(Landroid/content/Context;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    new-instance v0, Lpl0;

    .line 11
    .line 12
    const/16 v1, 0xe

    .line 13
    .line 14
    invoke-direct {v0, p2, p0, v1}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private static final loadAsync$lambda$1$0(Lkotlin/jvm/functions/Function1;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string p1, "dsh_keepalive"

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-virtual {p0, p1, v0}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method private final readConfig(Landroid/content/Context;)Ljava/lang/String;
    .locals 8

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :cond_0
    return-object v1

    .line 18
    :cond_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    const-string v0, "dsh.keepalive.config.v1"

    .line 23
    .line 24
    invoke-interface {p1, v0, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    const/4 v0, 0x0

    .line 29
    if-nez p1, :cond_4

    .line 30
    .line 31
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 32
    .line 33
    if-eqz p0, :cond_3

    .line 34
    .line 35
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    if-eqz p1, :cond_2

    .line 40
    .line 41
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0

    .line 46
    :cond_2
    return-object v1

    .line 47
    :cond_3
    new-instance p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 48
    .line 49
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 50
    .line 51
    .line 52
    sput-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 53
    .line 54
    return-object v1

    .line 55
    :cond_4
    const/4 v2, 0x2

    .line 56
    :try_start_0
    invoke-static {p1, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    array-length v3, p1

    .line 61
    const/16 v4, 0xc

    .line 62
    .line 63
    if-gt v3, v4, :cond_7

    .line 64
    .line 65
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 66
    .line 67
    if-eqz p1, :cond_6

    .line 68
    .line 69
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    if-eqz v2, :cond_5

    .line 74
    .line 75
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    :cond_5
    return-object v1

    .line 81
    :cond_6
    new-instance p1, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 82
    .line 83
    invoke-direct {p1, v0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 84
    .line 85
    .line 86
    sput-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 87
    .line 88
    return-object v1

    .line 89
    :cond_7
    const-string v3, "AES/GCM/NoPadding"

    .line 90
    .line 91
    invoke-static {v3}, Ljavax/crypto/Cipher;->getInstance(Ljava/lang/String;)Ljavax/crypto/Cipher;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    invoke-direct {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->secretKey()Ljavax/crypto/SecretKey;

    .line 96
    .line 97
    .line 98
    move-result-object v5

    .line 99
    new-instance v6, Ljavax/crypto/spec/GCMParameterSpec;

    .line 100
    .line 101
    const/16 v7, 0x80

    .line 102
    .line 103
    invoke-direct {v6, v7, p1, v0, v4}, Ljavax/crypto/spec/GCMParameterSpec;-><init>(I[BII)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v3, v2, v5, v6}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;Ljava/security/spec/AlgorithmParameterSpec;)V

    .line 107
    .line 108
    .line 109
    array-length v2, p1

    .line 110
    sub-int/2addr v2, v4

    .line 111
    invoke-virtual {v3, p1, v4, v2}, Ljavax/crypto/Cipher;->doFinal([BII)[B

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 119
    .line 120
    new-instance v3, Ljava/lang/String;

    .line 121
    .line 122
    invoke-direct {v3, p1, v2}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 123
    .line 124
    .line 125
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    if-eqz p1, :cond_8

    .line 130
    .line 131
    move-object v3, v1

    .line 132
    :cond_8
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 133
    .line 134
    if-eqz p1, :cond_a

    .line 135
    .line 136
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 137
    .line 138
    .line 139
    move-result v2

    .line 140
    if-eqz v2, :cond_9

    .line 141
    .line 142
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    return-object p0

    .line 147
    :cond_9
    return-object v1

    .line 148
    :cond_a
    new-instance p1, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 149
    .line 150
    if-eqz v3, :cond_b

    .line 151
    .line 152
    const/4 v2, 0x1

    .line 153
    goto :goto_0

    .line 154
    :cond_b
    move v2, v0

    .line 155
    :goto_0
    invoke-direct {p1, v2, v3}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 156
    .line 157
    .line 158
    sput-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 159
    .line 160
    return-object v3

    .line 161
    :catchall_0
    move-exception p1

    .line 162
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object p1

    .line 166
    const-string v2, "config restore failed: "

    .line 167
    .line 168
    const-string v3, "DSH-TaskMonitor"

    .line 169
    .line 170
    invoke-static {v2, p1, v3}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 174
    .line 175
    if-eqz p1, :cond_d

    .line 176
    .line 177
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 178
    .line 179
    .line 180
    move-result p0

    .line 181
    if-eqz p0, :cond_c

    .line 182
    .line 183
    invoke-virtual {p1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object v1

    .line 187
    :cond_c
    return-object v1

    .line 188
    :cond_d
    new-instance p1, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 189
    .line 190
    invoke-direct {p1, v0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 191
    .line 192
    .line 193
    sput-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 194
    .line 195
    invoke-direct {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->enqueueClear()V

    .line 196
    .line 197
    .line 198
    return-object v1
.end method

.method private final removeConfig()V
    .locals 2

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    :try_start_0
    invoke-direct {p0, v0}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-string v0, "dsh.keepalive.config.v1"

    .line 15
    .line 16
    invoke-interface {p0, v0}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :catchall_0
    move-exception p0

    .line 25
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const-string v0, "config clear failed: "

    .line 30
    .line 31
    const-string v1, "DSH-TaskMonitor"

    .line 32
    .line 33
    invoke-static {v0, p0, v1}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private static final save$lambda$1()V
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/KeepAliveConfigStore;->drainWrites()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final secretKey()Ljavax/crypto/SecretKey;
    .locals 4

    .line 1
    const-string p0, "dsh.keepalive.config.v1"

    .line 2
    .line 3
    const-string v0, "AndroidKeyStore"

    .line 4
    .line 5
    invoke-static {v0}, Ljava/security/KeyStore;->getInstance(Ljava/lang/String;)Ljava/security/KeyStore;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-virtual {v1, v2}, Ljava/security/KeyStore;->load(Ljava/security/KeyStore$LoadStoreParameter;)V

    .line 11
    .line 12
    .line 13
    :try_start_0
    invoke-virtual {v1, p0, v2}, Ljava/security/KeyStore;->getEntry(Ljava/lang/String;Ljava/security/KeyStore$ProtectionParameter;)Ljava/security/KeyStore$Entry;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    instance-of v3, v1, Ljava/security/KeyStore$SecretKeyEntry;

    .line 18
    .line 19
    if-eqz v3, :cond_0

    .line 20
    .line 21
    check-cast v1, Ljava/security/KeyStore$SecretKeyEntry;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    move-object v2, v1

    .line 24
    :catchall_0
    :cond_0
    if-eqz v2, :cond_1

    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/security/KeyStore$SecretKeyEntry;->getSecretKey()Ljavax/crypto/SecretKey;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_1
    const-string v1, "AES"

    .line 35
    .line 36
    invoke-static {v1, v0}, Ljavax/crypto/KeyGenerator;->getInstance(Ljava/lang/String;Ljava/lang/String;)Ljavax/crypto/KeyGenerator;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    new-instance v1, Landroid/security/keystore/KeyGenParameterSpec$Builder;

    .line 41
    .line 42
    const/4 v2, 0x3

    .line 43
    invoke-direct {v1, p0, v2}, Landroid/security/keystore/KeyGenParameterSpec$Builder;-><init>(Ljava/lang/String;I)V

    .line 44
    .line 45
    .line 46
    const-string p0, "GCM"

    .line 47
    .line 48
    filled-new-array {p0}, [Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {v1, p0}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->setBlockModes([Ljava/lang/String;)Landroid/security/keystore/KeyGenParameterSpec$Builder;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    const-string v1, "NoPadding"

    .line 57
    .line 58
    filled-new-array {v1}, [Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    invoke-virtual {p0, v1}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->setEncryptionPaddings([Ljava/lang/String;)Landroid/security/keystore/KeyGenParameterSpec$Builder;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    const/16 v1, 0x100

    .line 67
    .line 68
    invoke-virtual {p0, v1}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->setKeySize(I)Landroid/security/keystore/KeyGenParameterSpec$Builder;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-virtual {p0}, Landroid/security/keystore/KeyGenParameterSpec$Builder;->build()Landroid/security/keystore/KeyGenParameterSpec;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    invoke-virtual {v0, p0}, Ljavax/crypto/KeyGenerator;->init(Ljava/security/spec/AlgorithmParameterSpec;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0}, Ljavax/crypto/KeyGenerator;->generateKey()Ljavax/crypto/SecretKey;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    return-object p0
.end method

.method private final writeConfig(Ljava/lang/String;)V
    .locals 4

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    :try_start_0
    const-string v1, "AES/GCM/NoPadding"

    .line 7
    .line 8
    invoke-static {v1}, Ljavax/crypto/Cipher;->getInstance(Ljava/lang/String;)Ljavax/crypto/Cipher;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->secretKey()Ljavax/crypto/SecretKey;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    const/4 v3, 0x1

    .line 17
    invoke-virtual {v1, v3, v2}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1}, Ljavax/crypto/Cipher;->getIV()[B

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 28
    .line 29
    invoke-virtual {p1, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, p1}, Ljavax/crypto/Cipher;->doFinal([B)[B

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {v2, p1}, Lbb;->z([B[B)[B

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-direct {p0, v0}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    const-string v0, "dsh.keepalive.config.v1"

    .line 56
    .line 57
    const/4 v1, 0x2

    .line 58
    invoke-static {p1, v1}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-interface {p0, v0, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :catchall_0
    move-exception p0

    .line 71
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    const-string p1, "config persist failed: "

    .line 76
    .line 77
    const-string v0, "DSH-TaskMonitor"

    .line 78
    .line 79
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-void
.end method


# virtual methods
.method public final clear(Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    sput-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 9
    .line 10
    new-instance p1, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    const/4 v1, 0x0

    .line 14
    invoke-direct {p1, v0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 15
    .line 16
    .line 17
    sput-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 18
    .line 19
    invoke-direct {p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->enqueueClear()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final clearQuotaStopped(Landroid/content/Context;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const-string p1, "dsh.keepalive.quota_stopped_at.v1"

    .line 13
    .line 14
    invoke-interface {p0, p1}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    const-string p1, "quota clear failed: "

    .line 28
    .line 29
    const-string v0, "DSH-TaskMonitor"

    .line 30
    .line 31
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public final load(Landroid/content/Context;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 5
    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return-object p0

    .line 21
    :cond_1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sput-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 26
    .line 27
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->readConfig(Landroid/content/Context;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0
.end method

.method public final loadAsync(Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 8
    .line 9
    if-eqz p0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    :goto_0
    invoke-interface {p2, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    sput-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    new-instance p1, Landroid/os/Handler;

    .line 38
    .line 39
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 44
    .line 45
    .line 46
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->io:Ljava/util/concurrent/ExecutorService;

    .line 47
    .line 48
    new-instance v1, Lh;

    .line 49
    .line 50
    const/16 v2, 0x19

    .line 51
    .line 52
    invoke-direct {v1, p0, p1, p2, v2}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 53
    .line 54
    .line 55
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 56
    .line 57
    .line 58
    return-void
.end method

.method public final markQuotaStopped(Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const-string p1, "dsh.keepalive.quota_stopped_at.v1"

    .line 13
    .line 14
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 15
    .line 16
    .line 17
    move-result-wide v0

    .line 18
    invoke-interface {p0, p1, v0, v1}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const-string p1, "quota mark failed: "

    .line 32
    .line 33
    const-string v0, "DSH-TaskMonitor"

    .line 34
    .line 35
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public final quotaWindowPassed(Landroid/content/Context;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, 0x0

    .line 5
    .line 6
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    const-string p1, "dsh.keepalive.quota_stopped_at.v1"

    .line 11
    .line 12
    invoke-interface {p0, p1, v0, v1}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    .line 13
    .line 14
    .line 15
    move-result-wide p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    goto :goto_0

    .line 17
    :catchall_0
    move-wide p0, v0

    .line 18
    :goto_0
    cmp-long v0, p0, v0

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    if-gtz v0, :cond_0

    .line 22
    .line 23
    return v1

    .line 24
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 25
    .line 26
    .line 27
    move-result-wide v2

    .line 28
    sub-long/2addr v2, p0

    .line 29
    const-wide/32 p0, 0x5265c00

    .line 30
    .line 31
    .line 32
    cmp-long p0, v2, p0

    .line 33
    .line 34
    if-gez p0, :cond_1

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    :cond_1
    return v1
.end method

.method public final save(Landroid/content/Context;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->clear(Landroid/content/Context;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    sput-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->appContext:Landroid/content/Context;

    .line 22
    .line 23
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 24
    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getPresent()Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    invoke-virtual {p0}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;->getRaw()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-static {p0, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-eqz p0, :cond_1

    .line 42
    .line 43
    return-void

    .line 44
    :cond_1
    new-instance p0, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 45
    .line 46
    const/4 p1, 0x1

    .line 47
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/KeepAliveConfigStore$Cached;-><init>(ZLjava/lang/String;)V

    .line 48
    .line 49
    .line 50
    sput-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->cache:Lcom/dsh/mobile/KeepAliveConfigStore$Cached;

    .line 51
    .line 52
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->writeLock:Ljava/lang/Object;

    .line 53
    .line 54
    monitor-enter p0

    .line 55
    :try_start_0
    sput-object p2, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingRaw:Ljava/lang/String;

    .line 56
    .line 57
    const/4 p2, 0x0

    .line 58
    sput-boolean p2, Lcom/dsh/mobile/KeepAliveConfigStore;->pendingClear:Z

    .line 59
    .line 60
    sget-boolean p2, Lcom/dsh/mobile/KeepAliveConfigStore;->draining:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 61
    .line 62
    if-eqz p2, :cond_2

    .line 63
    .line 64
    monitor-exit p0

    .line 65
    return-void

    .line 66
    :cond_2
    :try_start_1
    sput-boolean p1, Lcom/dsh/mobile/KeepAliveConfigStore;->draining:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 67
    .line 68
    monitor-exit p0

    .line 69
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->io:Ljava/util/concurrent/ExecutorService;

    .line 70
    .line 71
    new-instance p1, Lsc0;

    .line 72
    .line 73
    const/4 p2, 0x2

    .line 74
    invoke-direct {p1, p2}, Lsc0;-><init>(B)V

    .line 75
    .line 76
    .line 77
    invoke-interface {p0, p1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :catchall_0
    move-exception p1

    .line 82
    monitor-exit p0

    .line 83
    throw p1
.end method
