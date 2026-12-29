.class public final Lcom/oblador/keychain/KeychainModule;
.super Lcom/oblador/keychain/NativeKeychainManagerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation runtime Lcom/facebook/react/module/annotations/ReactModule;
    name = "RNKeychainManager"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/KeychainModule$AccessControl;,
        Lcom/oblador/keychain/KeychainModule$AuthPromptOptions;,
        Lcom/oblador/keychain/KeychainModule$Companion;,
        Lcom/oblador/keychain/KeychainModule$Errors;,
        Lcom/oblador/keychain/KeychainModule$KnownCiphers;,
        Lcom/oblador/keychain/KeychainModule$Maps;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/oblador/keychain/KeychainModule$Companion;

.field public static final EMPTY_STRING:Ljava/lang/String; = ""

.field public static final FACE_SUPPORTED_NAME:Ljava/lang/String; = "Face"

.field public static final FINGERPRINT_SUPPORTED_NAME:Ljava/lang/String; = "Fingerprint"

.field public static final IRIS_SUPPORTED_NAME:Ljava/lang/String; = "Iris"

.field public static final KEYCHAIN_MODULE:Ljava/lang/String; = "RNKeychainManager"

.field private static final LOG_TAG:Ljava/lang/String;


# instance fields
.field private final cipherStorageMap:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            ">;"
        }
    .end annotation
.end field

.field private final coroutineScope:Lp70;

.field private final mutex:Lhu1;

.field private final prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/oblador/keychain/KeychainModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/oblador/keychain/KeychainModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 8
    .line 9
    const-string v0, "KeychainModule"

    .line 10
    .line 11
    sput-object v0, Lcom/oblador/keychain/KeychainModule;->LOG_TAG:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/oblador/keychain/NativeKeychainManagerSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/util/HashMap;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/oblador/keychain/KeychainModule;->cipherStorageMap:Ljava/util/Map;

    .line 13
    .line 14
    sget-object v0, Lhg0;->a:Lec0;

    .line 15
    .line 16
    invoke-static {}, Lby3;->a()Lir2;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    iput-object v0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 32
    .line 33
    new-instance v1, Lju1;

    .line 34
    .line 35
    invoke-direct {v1}, Lju1;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v1, p0, Lcom/oblador/keychain/KeychainModule;->mutex:Lhu1;

    .line 39
    .line 40
    new-instance v1, Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 41
    .line 42
    invoke-direct {v1, p1, v0}, Lcom/oblador/keychain/DataStorePrefsStorage;-><init>(Landroid/content/Context;Lp70;)V

    .line 43
    .line 44
    .line 45
    iput-object v1, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 46
    .line 47
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc;

    .line 48
    .line 49
    invoke-direct {v0, p1}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 50
    .line 51
    .line 52
    invoke-direct {p0, v0}, Lcom/oblador/keychain/KeychainModule;->addCipherStorageToMap(Lcom/oblador/keychain/cipherStorage/CipherStorage;)V

    .line 53
    .line 54
    .line 55
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesGcm;

    .line 56
    .line 57
    const/4 v1, 0x0

    .line 58
    invoke-direct {v0, p1, v1}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesGcm;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Z)V

    .line 59
    .line 60
    .line 61
    invoke-direct {p0, v0}, Lcom/oblador/keychain/KeychainModule;->addCipherStorageToMap(Lcom/oblador/keychain/cipherStorage/CipherStorage;)V

    .line 62
    .line 63
    .line 64
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesGcm;

    .line 65
    .line 66
    const/4 v1, 0x1

    .line 67
    invoke-direct {v0, p1, v1}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesGcm;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Z)V

    .line 68
    .line 69
    .line 70
    invoke-direct {p0, v0}, Lcom/oblador/keychain/KeychainModule;->addCipherStorageToMap(Lcom/oblador/keychain/cipherStorage/CipherStorage;)V

    .line 71
    .line 72
    .line 73
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreRsaEcb;

    .line 74
    .line 75
    invoke-direct {v0, p1}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreRsaEcb;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 76
    .line 77
    .line 78
    invoke-direct {p0, v0}, Lcom/oblador/keychain/KeychainModule;->addCipherStorageToMap(Lcom/oblador/keychain/cipherStorage/CipherStorage;)V

    .line 79
    .line 80
    .line 81
    return-void
.end method

.method public static final synthetic access$decryptCredentials(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/oblador/keychain/KeychainModule;->decryptCredentials(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$decryptToResult(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/oblador/keychain/KeychainModule;->decryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$encryptToResult(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;Lsi;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p7}, Lcom/oblador/keychain/KeychainModule;->encryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;Lsi;Lq60;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getMutex$p(Lcom/oblador/keychain/KeychainModule;)Lhu1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->mutex:Lhu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPrefsStorage$p(Lcom/oblador/keychain/KeychainModule;)Lcom/oblador/keychain/PrefsStorageBase;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getSelectedStorage(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/ReadableMap;)Lcom/oblador/keychain/cipherStorage/CipherStorage;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/oblador/keychain/KeychainModule;->getSelectedStorage(Lcom/facebook/react/bridge/ReadableMap;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$migrateCipherStorage(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Lsi;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p6}, Lcom/oblador/keychain/KeychainModule;->migrateCipherStorage(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Lsi;Lq60;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addCipherStorageToMap(Lcom/oblador/keychain/cipherStorage/CipherStorage;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->cipherStorageMap:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {p1}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {p0, v0, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private final decryptCredentials(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            "Lcom/oblador/keychain/PrefsStorageBase$ResultSet;",
            "Lsi;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    instance-of v0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p5

    .line 6
    check-cast v0, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;

    .line 7
    .line 8
    iget v1, v0, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->label:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->label:I

    .line 18
    .line 19
    :goto_0
    move-object p5, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;

    .line 22
    .line 23
    invoke-direct {v0, p0, p5}, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lq60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object v0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->result:Ljava/lang/Object;

    .line 28
    .line 29
    iget v1, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->label:I

    .line 30
    .line 31
    const/4 v2, 0x2

    .line 32
    const/4 v3, 0x1

    .line 33
    const/4 v4, 0x0

    .line 34
    if-eqz v1, :cond_3

    .line 35
    .line 36
    if-eq v1, v3, :cond_2

    .line 37
    .line 38
    if-ne v1, v2, :cond_1

    .line 39
    .line 40
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$5:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast p0, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 43
    .line 44
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$4:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast p0, Ljava/lang/String;

    .line 47
    .line 48
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$3:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast p0, Lsi;

    .line 51
    .line 52
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$2:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast p0, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 55
    .line 56
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$1:Ljava/lang/Object;

    .line 57
    .line 58
    check-cast p0, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 59
    .line 60
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$0:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast p0, Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    goto :goto_2

    .line 68
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 69
    .line 70
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    return-object v4

    .line 74
    :cond_2
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$4:Ljava/lang/Object;

    .line 75
    .line 76
    check-cast p0, Ljava/lang/String;

    .line 77
    .line 78
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$3:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast p0, Lsi;

    .line 81
    .line 82
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$2:Ljava/lang/Object;

    .line 83
    .line 84
    check-cast p0, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 85
    .line 86
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$1:Ljava/lang/Object;

    .line 87
    .line 88
    check-cast p0, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 89
    .line 90
    iget-object p0, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$0:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p0, Ljava/lang/String;

    .line 93
    .line 94
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    return-object v0

    .line 98
    :cond_3
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    iget-object v0, p3, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->cipherStorageName:Ljava/lang/String;

    .line 102
    .line 103
    invoke-interface {p2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v1

    .line 107
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    sget-object v5, Lq70;->W:Lq70;

    .line 112
    .line 113
    if-eqz v1, :cond_4

    .line 114
    .line 115
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$0:Ljava/lang/Object;

    .line 116
    .line 117
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$1:Ljava/lang/Object;

    .line 118
    .line 119
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$2:Ljava/lang/Object;

    .line 120
    .line 121
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$3:Ljava/lang/Object;

    .line 122
    .line 123
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$4:Ljava/lang/Object;

    .line 124
    .line 125
    iput v3, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->label:I

    .line 126
    .line 127
    invoke-direct/range {p0 .. p5}, Lcom/oblador/keychain/KeychainModule;->decryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    if-eq p0, v5, :cond_5

    .line 132
    .line 133
    return-object p0

    .line 134
    :cond_4
    invoke-virtual {p0, v0}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageByName(Ljava/lang/String;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 135
    .line 136
    .line 137
    move-result-object p2

    .line 138
    if-eqz p2, :cond_7

    .line 139
    .line 140
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$0:Ljava/lang/Object;

    .line 141
    .line 142
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$1:Ljava/lang/Object;

    .line 143
    .line 144
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$2:Ljava/lang/Object;

    .line 145
    .line 146
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$3:Ljava/lang/Object;

    .line 147
    .line 148
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$4:Ljava/lang/Object;

    .line 149
    .line 150
    iput-object v4, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->L$5:Ljava/lang/Object;

    .line 151
    .line 152
    iput v2, p5, Lcom/oblador/keychain/KeychainModule$decryptCredentials$1;->label:I

    .line 153
    .line 154
    invoke-direct/range {p0 .. p5}, Lcom/oblador/keychain/KeychainModule;->decryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    if-ne v0, v5, :cond_6

    .line 159
    .line 160
    :cond_5
    return-object v5

    .line 161
    :cond_6
    :goto_2
    check-cast v0, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 162
    .line 163
    return-object v0

    .line 164
    :cond_7
    new-instance p0, Lcom/oblador/keychain/exceptions/KeyStoreAccessException;

    .line 165
    .line 166
    const-string p1, "Wrong cipher storage name \'"

    .line 167
    .line 168
    const-string p2, "\' or cipher not available"

    .line 169
    .line 170
    invoke-static {p1, v0, p2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object p1

    .line 174
    invoke-direct {p0, p1}, Lcom/oblador/keychain/exceptions/KeyStoreAccessException;-><init>(Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    throw p0
.end method

.method private final decryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            "Lcom/oblador/keychain/PrefsStorageBase$ResultSet;",
            "Lsi;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p2, p4}, Lcom/oblador/keychain/KeychainModule;->getInteractiveHandler(Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)Lcom/oblador/keychain/resultHandler/ResultHandler;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p3}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getUsername()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p4

    .line 9
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast p4, [B

    .line 13
    .line 14
    invoke-virtual {p3}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getPassword()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p3

    .line 18
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    check-cast p3, [B

    .line 22
    .line 23
    sget-object p5, Lcom/oblador/keychain/SecurityLevel;->ANY:Lcom/oblador/keychain/SecurityLevel;

    .line 24
    .line 25
    move-object v0, p1

    .line 26
    move-object p1, p0

    .line 27
    move-object p0, p2

    .line 28
    move-object p2, v0

    .line 29
    move-object v0, p4

    .line 30
    move-object p4, p3

    .line 31
    move-object p3, v0

    .line 32
    invoke-interface/range {p0 .. p5}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->decrypt(Lcom/oblador/keychain/resultHandler/ResultHandler;Ljava/lang/String;[B[BLcom/oblador/keychain/SecurityLevel;)V

    .line 33
    .line 34
    .line 35
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getError()Ljava/lang/Throwable;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    if-nez p0, :cond_1

    .line 40
    .line 41
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    if-eqz p0, :cond_0

    .line 46
    .line 47
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    return-object p0

    .line 55
    :cond_0
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 56
    .line 57
    const-string p1, "No decryption results and no error. Something deeply wrong!"

    .line 58
    .line 59
    invoke-direct {p0, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    throw p0

    .line 63
    :cond_1
    new-instance p1, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 64
    .line 65
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    invoke-direct {p1, p2, p0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 70
    .line 71
    .line 72
    throw p1
.end method

.method private final encryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;Lsi;Lq60;)Ljava/lang/Object;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/SecurityLevel;",
            "Lsi;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p2, p6}, Lcom/oblador/keychain/KeychainModule;->getInteractiveHandler(Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)Lcom/oblador/keychain/resultHandler/ResultHandler;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    move-object v0, p1

    .line 6
    move-object p1, p0

    .line 7
    move-object p0, p2

    .line 8
    move-object p2, v0

    .line 9
    invoke-interface/range {p0 .. p5}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->encrypt(Lcom/oblador/keychain/resultHandler/ResultHandler;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;)V

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getError()Ljava/lang/Throwable;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-nez p0, :cond_1

    .line 17
    .line 18
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-interface {p1}, Lcom/oblador/keychain/resultHandler/ResultHandler;->getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_0
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 33
    .line 34
    const-string p1, "No encryption results and no error. Something deeply wrong!"

    .line 35
    .line 36
    invoke-direct {p0, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw p0

    .line 40
    :cond_1
    new-instance p1, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 41
    .line 42
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    invoke-direct {p1, p2, p0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 47
    .line 48
    .line 49
    throw p1
.end method

.method private final getGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 2
    .line 3
    new-instance v1, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;

    .line 4
    .line 5
    const/4 v6, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-object v3, p1

    .line 8
    move-object v5, p2

    .line 9
    move-object v4, p3

    .line 10
    invoke-direct/range {v1 .. v6}, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;-><init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableMap;Lq60;)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x3

    .line 14
    const/4 p1, 0x0

    .line 15
    invoke-static {v0, p1, p1, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final getInteractiveHandler(Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)Lcom/oblador/keychain/resultHandler/ResultHandler;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-object v0, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->INSTANCE:Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;

    .line 9
    .line 10
    invoke-virtual {v0, p0, p1, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->getHandler(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)Lcom/oblador/keychain/resultHandler/ResultHandler;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method private final getSecurityLevel(ZZ)Lcom/oblador/keychain/SecurityLevel;
    .locals 1

    .line 1
    :try_start_0
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageForCurrentAPILevel(ZZ)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-interface {p1}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->securityLevel()Lcom/oblador/keychain/SecurityLevel;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    sget-object p2, Lcom/oblador/keychain/SecurityLevel;->SECURE_SOFTWARE:Lcom/oblador/keychain/SecurityLevel;

    .line 10
    .line 11
    invoke-virtual {p1, p2}, Lcom/oblador/keychain/SecurityLevel;->satisfiesSafetyThreshold(Lcom/oblador/keychain/SecurityLevel;)Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-nez p1, :cond_0

    .line 16
    .line 17
    sget-object p0, Lcom/oblador/keychain/SecurityLevel;->ANY:Lcom/oblador/keychain/SecurityLevel;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isSecureHardwareAvailable()Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    sget-object p0, Lcom/oblador/keychain/SecurityLevel;->SECURE_HARDWARE:Lcom/oblador/keychain/SecurityLevel;
    :try_end_0
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    return-object p2

    .line 30
    :catch_0
    move-exception p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    new-instance p2, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v0, "Security Level Exception: "

    .line 38
    .line 39
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    const-string p2, "RNKeychainManager"

    .line 50
    .line 51
    invoke-static {p2, p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 52
    .line 53
    .line 54
    sget-object p0, Lcom/oblador/keychain/SecurityLevel;->ANY:Lcom/oblador/keychain/SecurityLevel;

    .line 55
    .line 56
    return-object p0
.end method

.method private final getSelectedStorage(Lcom/facebook/react/bridge/ReadableMap;)Lcom/oblador/keychain/cipherStorage/CipherStorage;
    .locals 3

    .line 1
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAccessControlOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/KeychainModule$Companion;->getUseBiometry(Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/KeychainModule$Companion;->getUsePasscode(Ljava/lang/String;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getSpecificStorageOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageByName(Ljava/lang/String;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p1, 0x0

    .line 27
    :goto_0
    if-nez p1, :cond_1

    .line 28
    .line 29
    invoke-virtual {p0, v2, v1}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageForCurrentAPILevel(ZZ)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    :cond_1
    return-object p1
.end method

.method private final migrateCipherStorage(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Lsi;Lq60;)Ljava/lang/Object;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;",
            "Lsi;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    instance-of v0, p6, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p6

    .line 6
    check-cast v0, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;

    .line 7
    .line 8
    iget v1, v0, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->label:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->label:I

    .line 18
    .line 19
    :goto_0
    move-object v8, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;

    .line 22
    .line 23
    invoke-direct {v0, p0, p6}, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lq60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object p6, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->result:Ljava/lang/Object;

    .line 28
    .line 29
    iget v0, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->label:I

    .line 30
    .line 31
    const/4 v1, 0x1

    .line 32
    const/4 v2, 0x0

    .line 33
    if-eqz v0, :cond_2

    .line 34
    .line 35
    if-ne v0, v1, :cond_1

    .line 36
    .line 37
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$6:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast p1, Ljava/lang/String;

    .line 40
    .line 41
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$5:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p1, Ljava/lang/String;

    .line 44
    .line 45
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$4:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast p1, Lsi;

    .line 48
    .line 49
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$3:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p1, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 52
    .line 53
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$2:Ljava/lang/Object;

    .line 54
    .line 55
    move-object p3, p1

    .line 56
    check-cast p3, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 57
    .line 58
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$1:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast p1, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 61
    .line 62
    iget-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$0:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast p1, Ljava/lang/String;

    .line 65
    .line 66
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    move-object v1, p0

    .line 70
    goto :goto_2

    .line 71
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 72
    .line 73
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    return-object v2

    .line 77
    :cond_2
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p4}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getUsername()Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object p6

    .line 84
    move-object v4, p6

    .line 85
    check-cast v4, Ljava/lang/String;

    .line 86
    .line 87
    if-eqz v4, :cond_5

    .line 88
    .line 89
    invoke-virtual {p4}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getPassword()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p6

    .line 93
    move-object v5, p6

    .line 94
    check-cast v5, Ljava/lang/String;

    .line 95
    .line 96
    if-eqz v5, :cond_4

    .line 97
    .line 98
    invoke-virtual {p4}, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;->getSecurityLevel()Lcom/oblador/keychain/SecurityLevel;

    .line 99
    .line 100
    .line 101
    move-result-object v6

    .line 102
    iput-object p1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$0:Ljava/lang/Object;

    .line 103
    .line 104
    iput-object v2, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$1:Ljava/lang/Object;

    .line 105
    .line 106
    iput-object p3, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$2:Ljava/lang/Object;

    .line 107
    .line 108
    iput-object v2, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$3:Ljava/lang/Object;

    .line 109
    .line 110
    iput-object v2, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$4:Ljava/lang/Object;

    .line 111
    .line 112
    iput-object v2, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$5:Ljava/lang/Object;

    .line 113
    .line 114
    iput-object v2, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->L$6:Ljava/lang/Object;

    .line 115
    .line 116
    iput v1, v8, Lcom/oblador/keychain/KeychainModule$migrateCipherStorage$1;->label:I

    .line 117
    .line 118
    move-object v1, p0

    .line 119
    move-object v2, p1

    .line 120
    move-object v3, p2

    .line 121
    move-object v7, p5

    .line 122
    invoke-direct/range {v1 .. v8}, Lcom/oblador/keychain/KeychainModule;->encryptToResult(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;Lsi;Lq60;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object p6

    .line 126
    sget-object p0, Lq70;->W:Lq70;

    .line 127
    .line 128
    if-ne p6, p0, :cond_3

    .line 129
    .line 130
    return-object p0

    .line 131
    :cond_3
    move-object p1, v2

    .line 132
    :goto_2
    move-object v2, p6

    .line 133
    check-cast v2, Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 134
    .line 135
    iget-object v0, v1, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 136
    .line 137
    const/16 v5, 0xc

    .line 138
    .line 139
    const/4 v6, 0x0

    .line 140
    const/4 v3, 0x0

    .line 141
    const/4 v4, 0x0

    .line 142
    move-object v1, p1

    .line 143
    invoke-static/range {v0 .. v6}, Lcom/oblador/keychain/PrefsStorageBase;->storeEncryptedEntry$default(Lcom/oblador/keychain/PrefsStorageBase;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;ILjava/lang/Object;)V

    .line 144
    .line 145
    .line 146
    invoke-interface {p3, v1}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->removeKey(Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    sget-object p0, Ln13;->a:Ln13;

    .line 150
    .line 151
    return-object p0

    .line 152
    :cond_4
    const-string p0, "Password cannot be null"

    .line 153
    .line 154
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    return-object v2

    .line 158
    :cond_5
    const-string p0, "Username cannot be null"

    .line 159
    .line 160
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    return-object v2
.end method

.method private final resetGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2

    .line 1
    const-string v0, "RNKeychainManager"

    .line 2
    .line 3
    :try_start_0
    iget-object v1, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 4
    .line 5
    invoke-interface {v1, p1}, Lcom/oblador/keychain/PrefsStorageBase;->getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    iget-object v1, v1, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->cipherStorageName:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {p0, v1}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageByName(Ljava/lang/String;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    invoke-interface {v1, p1}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->removeKey(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 23
    .line 24
    invoke-interface {p0, p1}, Lcom/oblador/keychain/PrefsStorageBase;->removeEntry(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 28
    .line 29
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-static {v0, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 39
    .line 40
    .line 41
    const-string p1, "E_INTERNAL_ERROR"

    .line 42
    .line 43
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :catch_0
    move-exception p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-static {v0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 56
    .line 57
    .line 58
    const-string p1, "E_STORAGE_ACCESS_ERROR"

    .line 59
    .line 60
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    :goto_0
    return-void
.end method

.method private final setGenericPassword(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 2
    .line 3
    new-instance v1, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;

    .line 4
    .line 5
    const/4 v9, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-object v6, p1

    .line 8
    move-object v3, p2

    .line 9
    move-object v4, p3

    .line 10
    move-object v5, p4

    .line 11
    move-object v8, p5

    .line 12
    move-object/from16 v7, p6

    .line 13
    .line 14
    invoke-direct/range {v1 .. v9}, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;-><init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x3

    .line 18
    const/4 p1, 0x0

    .line 19
    invoke-static {v0, p1, p1, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public static synthetic setGenericPassword$default(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;ILjava/lang/Object;)V
    .locals 7

    .line 1
    and-int/lit8 p7, p7, 0x20

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const-string p6, "generic"

    .line 6
    .line 7
    :cond_0
    move-object v0, p0

    .line 8
    move-object v1, p1

    .line 9
    move-object v2, p2

    .line 10
    move-object v3, p3

    .line 11
    move-object v4, p4

    .line 12
    move-object v5, p5

    .line 13
    move-object v6, p6

    .line 14
    invoke-direct/range {v0 .. v6}, Lcom/oblador/keychain/KeychainModule;->setGenericPassword(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public getAllGenericPasswordServices(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 5
    .line 6
    new-instance v0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-direct {v0, p0, p2, v1}, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x3

    .line 13
    invoke-static {p1, v1, v1, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public getAllInternetCredentialServers(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 5
    .line 6
    new-instance v1, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p0, p1, p2, v2}, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x3

    .line 13
    invoke-static {v0, v2, v2, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final getCipherStorageByName(Ljava/lang/String;)Lcom/oblador/keychain/cipherStorage/CipherStorage;
    .locals 0
    .param p1    # Ljava/lang/String;
        .annotation runtime Lcom/oblador/keychain/KeychainModule$KnownCiphers;
        .end annotation
    .end param

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->cipherStorageMap:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 11
    .line 12
    return-object p0
.end method

.method public final getCipherStorageForCurrentAPILevel(ZZ)Lcom/oblador/keychain/cipherStorage/CipherStorage;
    .locals 7

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-eqz p1, :cond_1

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isFingerprintAuthAvailable()Z

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isFaceAuthAvailable()Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-nez p1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isIrisAuthAvailable()Z

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    if-eqz p1, :cond_1

    .line 24
    .line 25
    :cond_0
    move p1, v2

    .line 26
    goto :goto_0

    .line 27
    :cond_1
    move p1, v1

    .line 28
    :goto_0
    if-eqz p2, :cond_2

    .line 29
    .line 30
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isPasscodeAvailable()Z

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    if-eqz p2, :cond_2

    .line 35
    .line 36
    move v1, v2

    .line 37
    :cond_2
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->cipherStorageMap:Ljava/util/Map;

    .line 38
    .line 39
    invoke-interface {p0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    const/4 p2, 0x0

    .line 48
    :cond_3
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    const-string v3, "RNKeychainManager"

    .line 53
    .line 54
    if-eqz v2, :cond_6

    .line 55
    .line 56
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    check-cast v2, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 61
    .line 62
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    new-instance v5, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    const-string v6, "Probe cipher storage: "

    .line 69
    .line 70
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getMinSupportedApiLevel()I

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCapabilityLevel()I

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-gt v3, v0, :cond_3

    .line 92
    .line 93
    if-eqz p2, :cond_4

    .line 94
    .line 95
    invoke-interface {p2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCapabilityLevel()I

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-lt v4, v3, :cond_3

    .line 100
    .line 101
    :cond_4
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->isAuthSupported()Z

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    if-eqz v3, :cond_5

    .line 106
    .line 107
    if-nez p1, :cond_5

    .line 108
    .line 109
    if-eqz v1, :cond_3

    .line 110
    .line 111
    :cond_5
    move-object p2, v2

    .line 112
    goto :goto_1

    .line 113
    :cond_6
    if-eqz p2, :cond_7

    .line 114
    .line 115
    invoke-interface {p2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    new-instance p1, Ljava/lang/StringBuilder;

    .line 120
    .line 121
    const-string v0, "Selected storage: "

    .line 122
    .line 123
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 134
    .line 135
    .line 136
    return-object p2

    .line 137
    :cond_7
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 138
    .line 139
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 140
    .line 141
    const-string p2, "Unsupported Android SDK "

    .line 142
    .line 143
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    const-string p2, "E_INVALID_PARAMETERS"

    .line 148
    .line 149
    invoke-direct {p0, p1, p2}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    throw p0
.end method

.method public getConstants()Ljava/util/Map;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v0, Lcom/oblador/keychain/SecurityLevel;->ANY:Lcom/oblador/keychain/SecurityLevel;

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/oblador/keychain/SecurityLevel;->jsName()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    const-string v1, "ANY"

    .line 13
    .line 14
    invoke-interface {p0, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    sget-object v0, Lcom/oblador/keychain/SecurityLevel;->SECURE_SOFTWARE:Lcom/oblador/keychain/SecurityLevel;

    .line 18
    .line 19
    invoke-virtual {v0}, Lcom/oblador/keychain/SecurityLevel;->jsName()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const-string v1, "SECURE_SOFTWARE"

    .line 24
    .line 25
    invoke-interface {p0, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    sget-object v0, Lcom/oblador/keychain/SecurityLevel;->SECURE_HARDWARE:Lcom/oblador/keychain/SecurityLevel;

    .line 29
    .line 30
    invoke-virtual {v0}, Lcom/oblador/keychain/SecurityLevel;->jsName()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const-string v1, "SECURE_HARDWARE"

    .line 35
    .line 36
    invoke-interface {p0, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    return-object p0
.end method

.method public getGenericPasswordForOptions(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getServiceOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-direct {p0, v0, p1, p2}, Lcom/oblador/keychain/KeychainModule;->getGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public getInternetCredentialsForServer(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2, p3}, Lcom/oblador/keychain/KeychainModule;->getGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "RNKeychainManager"

    .line 2
    .line 3
    return-object p0
.end method

.method public getSecurityLevel(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAccessControlOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    move-result-object p1

    .line 58
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->getUseBiometry(Ljava/lang/String;)Z

    move-result v1

    .line 59
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->getUsePasscode(Ljava/lang/String;)Z

    move-result p1

    .line 60
    invoke-direct {p0, v1, p1}, Lcom/oblador/keychain/KeychainModule;->getSecurityLevel(ZZ)Lcom/oblador/keychain/SecurityLevel;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/Enum;->name()Ljava/lang/String;

    move-result-object p0

    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public getSupportedBiometryType(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/DeviceAvailability;->isStrongBiometricAuthAvailable(Landroid/content/Context;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/4 v1, 0x0

    .line 18
    if-eqz v0, :cond_2

    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isFingerprintAuthAvailable()Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    const-string v1, "Fingerprint"

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isFaceAuthAvailable()Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_1

    .line 34
    .line 35
    const-string v1, "Face"

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    invoke-virtual {p0}, Lcom/oblador/keychain/KeychainModule;->isIrisAuthAvailable()Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-eqz p0, :cond_2

    .line 43
    .line 44
    const-string v1, "Iris"

    .line 45
    .line 46
    :cond_2
    :goto_0
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :catchall_0
    move-exception p0

    .line 51
    const-string v0, "RNKeychainManager"

    .line 52
    .line 53
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 58
    .line 59
    .line 60
    const-string v0, "E_INTERNAL_ERROR"

    .line 61
    .line 62
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 63
    .line 64
    .line 65
    return-void
.end method

.method public hasGenericPasswordForOptions(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getServiceOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 11
    .line 12
    invoke-interface {p0, p1}, Lcom/oblador/keychain/PrefsStorageBase;->getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    new-instance p0, Ljava/lang/StringBuilder;

    .line 19
    .line 20
    const-string v0, "No entry found for service: "

    .line 21
    .line 22
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string p1, "RNKeychainManager"

    .line 33
    .line 34
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 38
    .line 39
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_0
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 44
    .line 45
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    return-void
.end method

.method public hasInternetCredentialsForOptions(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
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
    const-string v0, "server"

    .line 8
    .line 9
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 14
    .line 15
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAliasOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->prefsStorage:Lcom/oblador/keychain/PrefsStorageBase;

    .line 20
    .line 21
    invoke-interface {p0, p1}, Lcom/oblador/keychain/PrefsStorageBase;->getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-nez p0, :cond_0

    .line 26
    .line 27
    new-instance p0, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v0, "No entry found for service: "

    .line 30
    .line 31
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    const-string p1, "RNKeychainManager"

    .line 42
    .line 43
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 44
    .line 45
    .line 46
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 47
    .line 48
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_0
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 53
    .line 54
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method public invalidate()V
    .locals 2

    .line 1
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 5
    .line 6
    invoke-static {v0}, Lyy3;->e(Lp70;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule;->coroutineScope:Lp70;

    .line 13
    .line 14
    new-instance v0, Ljava/util/concurrent/CancellationException;

    .line 15
    .line 16
    const-string v1, "RNKeychainManager has been destroyed."

    .line 17
    .line 18
    invoke-direct {v0, v1}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const/4 v1, 0x0

    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 23
    .line 24
    .line 25
    invoke-static {p0, v0}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    sget-object p0, Lcom/oblador/keychain/cipherStorage/CipherCache;->INSTANCE:Lcom/oblador/keychain/cipherStorage/CipherCache;

    .line 29
    .line 30
    invoke-virtual {p0}, Lcom/oblador/keychain/cipherStorage/CipherCache;->clearCache()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final isFaceAuthAvailable()Z
    .locals 2

    .line 1
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/DeviceAvailability;->isStrongBiometricAuthAvailable(Landroid/content/Context;)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isFaceAuthAvailable(Landroid/content/Context;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    const/4 p0, 0x1

    .line 30
    return p0

    .line 31
    :cond_0
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method public final isFingerprintAuthAvailable()Z
    .locals 2

    .line 1
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/DeviceAvailability;->isStrongBiometricAuthAvailable(Landroid/content/Context;)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isFingerprintAuthAvailable(Landroid/content/Context;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    const/4 p0, 0x1

    .line 30
    return p0

    .line 31
    :cond_0
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method public final isIrisAuthAvailable()Z
    .locals 2

    .line 1
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1}, Lcom/oblador/keychain/DeviceAvailability;->isStrongBiometricAuthAvailable(Landroid/content/Context;)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isIrisAuthAvailable(Landroid/content/Context;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    const/4 p0, 0x1

    .line 30
    return p0

    .line 31
    :cond_0
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method public isPasscodeAuthAvailable(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isDevicePasscodeAvailable(Landroid/content/Context;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :catchall_0
    move-exception p0

    .line 26
    const-string v0, "RNKeychainManager"

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 33
    .line 34
    .line 35
    const-string v0, "E_INTERNAL_ERROR"

    .line 36
    .line 37
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public final isPasscodeAvailable()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isDevicePasscodeAvailable(Landroid/content/Context;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final isSecureHardwareAvailable()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/DeviceAvailability;->INSTANCE:Lcom/oblador/keychain/DeviceAvailability;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/DeviceAvailability;->isStrongboxAvailable(Landroid/content/Context;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public resetGenericPasswordForOptions(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getServiceOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-direct {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule;->resetGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public resetInternetCredentialsForOptions(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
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
    const-string v0, "server"

    .line 8
    .line 9
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 14
    .line 15
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAliasOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-direct {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule;->resetGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public setGenericPasswordForOptions(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 11
    .line 12
    invoke-static {v0, p1}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getServiceOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    const/16 v8, 0x20

    .line 17
    .line 18
    const/4 v9, 0x0

    .line 19
    const/4 v7, 0x0

    .line 20
    move-object v1, p0

    .line 21
    move-object v5, p1

    .line 22
    move-object v3, p2

    .line 23
    move-object v4, p3

    .line 24
    move-object v6, p4

    .line 25
    invoke-static/range {v1 .. v9}, Lcom/oblador/keychain/KeychainModule;->setGenericPassword$default(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;ILjava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public setInternetCredentialsForServer(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 7
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    const-string v6, "internet"

    .line 14
    .line 15
    move-object v0, p0

    .line 16
    move-object v1, p1

    .line 17
    move-object v2, p2

    .line 18
    move-object v3, p3

    .line 19
    move-object v4, p4

    .line 20
    move-object v5, p5

    .line 21
    invoke-direct/range {v0 .. v6}, Lcom/oblador/keychain/KeychainModule;->setGenericPassword(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method
