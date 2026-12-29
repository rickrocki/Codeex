.class public Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;
.super Lpi;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/oblador/keychain/resultHandler/ResultHandler;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric$WhenMappings;
    }
.end annotation


# instance fields
.field private final LOG_TAG:Ljava/lang/String;

.field private final condition:Ljava/util/concurrent/locks/Condition;

.field private context:Lcom/oblador/keychain/resultHandler/CryptoContext;

.field private decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

.field private encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

.field private error:Ljava/lang/Throwable;

.field private final executor:Ljava/util/concurrent/Executor;

.field private final lock:Ljava/util/concurrent/locks/ReentrantLock;

.field private promptInfo:Lsi;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)V
    .locals 0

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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 14
    .line 15
    iput-object p3, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->promptInfo:Lsi;

    .line 16
    .line 17
    check-cast p2, Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 18
    .line 19
    iput-object p2, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 20
    .line 21
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->executor:Ljava/util/concurrent/Executor;

    .line 29
    .line 30
    new-instance p1, Ljava/util/concurrent/locks/ReentrantLock;

    .line 31
    .line 32
    invoke-direct {p1}, Ljava/util/concurrent/locks/ReentrantLock;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->lock:Ljava/util/concurrent/locks/ReentrantLock;

    .line 36
    .line 37
    invoke-virtual {p1}, Ljava/util/concurrent/locks/ReentrantLock;->newCondition()Ljava/util/concurrent/locks/Condition;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->condition:Ljava/util/concurrent/locks/Condition;

    .line 42
    .line 43
    const-string p1, "ResultHandlerInteractiveBiometric"

    .line 44
    .line 45
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 46
    .line 47
    return-void
.end method

.method public static synthetic a(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->startAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final mapBiometricPromptError(ILjava/lang/String;)Lcom/oblador/keychain/exceptions/KeychainException;
    .locals 1

    .line 1
    const/4 p0, 0x1

    .line 2
    if-eq p1, p0, :cond_2

    .line 3
    .line 4
    const/4 p0, 0x3

    .line 5
    if-eq p1, p0, :cond_1

    .line 6
    .line 7
    const/4 p0, 0x5

    .line 8
    const-string v0, "E_AUTH_CANCELED"

    .line 9
    .line 10
    if-eq p1, p0, :cond_0

    .line 11
    .line 12
    packed-switch p1, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 16
    .line 17
    const-string p1, "E_AUTH_ERROR"

    .line 18
    .line 19
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_0
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 24
    .line 25
    const-string p1, "E_PASSCODE_NOT_SET"

    .line 26
    .line 27
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-object p0

    .line 31
    :pswitch_1
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 32
    .line 33
    invoke-direct {p0, p2, v0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-object p0

    .line 37
    :pswitch_2
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 38
    .line 39
    const-string p1, "E_BIOMETRIC_UNAVAILABLE"

    .line 40
    .line 41
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_3
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 46
    .line 47
    const-string p1, "E_BIOMETRIC_NOT_ENROLLED"

    .line 48
    .line 49
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object p0

    .line 53
    :pswitch_4
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 54
    .line 55
    invoke-direct {p0, p2, v0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    return-object p0

    .line 59
    :pswitch_5
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 60
    .line 61
    const-string p1, "E_BIOMETRIC_LOCKOUT_PERMANENT"

    .line 62
    .line 63
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-object p0

    .line 67
    :pswitch_6
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 68
    .line 69
    const-string p1, "E_BIOMETRIC_VENDOR_ERROR"

    .line 70
    .line 71
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_7
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 76
    .line 77
    const-string p1, "E_BIOMETRIC_LOCKOUT"

    .line 78
    .line 79
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-object p0

    .line 83
    :cond_0
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 84
    .line 85
    invoke-direct {p0, p2, v0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    return-object p0

    .line 89
    :cond_1
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 90
    .line 91
    const-string p1, "E_BIOMETRIC_TIMEOUT"

    .line 92
    .line 93
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    return-object p0

    .line 97
    :cond_2
    new-instance p0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 98
    .line 99
    const-string p1, "E_BIOMETRIC_TEMPORARILY_UNAVAILABLE"

    .line 100
    .line 101
    invoke-direct {p0, p2, p1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    return-object p0

    .line 105
    :pswitch_data_0
    .packed-switch 0x7
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private static final startAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->startAuthentication()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public askAccessPermissions(Lcom/oblador/keychain/resultHandler/CryptoContext;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 5
    .line 6
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    invoke-static {v0}, Lcom/oblador/keychain/DeviceAvailability;->isPermissionsGranted(Landroid/content/Context;)Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_2

    .line 13
    .line 14
    new-instance v0, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 15
    .line 16
    const-string v1, "Could not start biometric Authentication. No permissions granted."

    .line 17
    .line 18
    invoke-direct {v0, v1}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getOperation()Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    sget-object v1, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 26
    .line 27
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    aget v1, v1, v2

    .line 32
    .line 33
    const/4 v2, 0x1

    .line 34
    const/4 v3, 0x0

    .line 35
    if-eq v1, v2, :cond_1

    .line 36
    .line 37
    const/4 v2, 0x2

    .line 38
    if-ne v1, v2, :cond_0

    .line 39
    .line 40
    invoke-virtual {p0, v3, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    throw v3

    .line 48
    :cond_1
    invoke-virtual {p0, v3, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_2
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->startAuthentication()V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public final authenticateWithPrompt(Landroidx/fragment/app/r;)Lti;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lti;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->executor:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    if-eqz v1, :cond_a

    .line 13
    .line 14
    invoke-virtual {p1}, Landroidx/fragment/app/r;->getSupportFragmentManager()Landroidx/fragment/app/x;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    new-instance v4, Lhi2;

    .line 19
    .line 20
    invoke-direct {v4, p1}, Lhi2;-><init>(Landroidx/fragment/app/r;)V

    .line 21
    .line 22
    .line 23
    const-class p1, Lyi;

    .line 24
    .line 25
    invoke-virtual {v4, p1}, Lhi2;->b(Ljava/lang/Class;)Lb73;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Lyi;

    .line 30
    .line 31
    iput-object v3, v0, Lti;->a:Landroidx/fragment/app/x;

    .line 32
    .line 33
    iput-object v1, p1, Lyi;->d:Ljava/util/concurrent/Executor;

    .line 34
    .line 35
    iput-object p0, p1, Lyi;->e:Lpi;

    .line 36
    .line 37
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->promptInfo:Lsi;

    .line 38
    .line 39
    if-eqz p0, :cond_9

    .line 40
    .line 41
    const-string p1, "BiometricPromptCompat"

    .line 42
    .line 43
    if-nez v3, :cond_0

    .line 44
    .line 45
    const-string p0, "Unable to start authentication. Client fragment manager was null."

    .line 46
    .line 47
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 48
    .line 49
    .line 50
    return-object v0

    .line 51
    :cond_0
    invoke-virtual {v3}, Landroidx/fragment/app/x;->O()Z

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-eqz v1, :cond_1

    .line 56
    .line 57
    const-string p0, "Unable to start authentication. Called after onSaveInstanceState()."

    .line 58
    .line 59
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 60
    .line 61
    .line 62
    return-object v0

    .line 63
    :cond_1
    iget-object p1, v0, Lti;->a:Landroidx/fragment/app/x;

    .line 64
    .line 65
    const-string v1, "androidx.biometric.BiometricFragment"

    .line 66
    .line 67
    invoke-virtual {p1, v1}, Landroidx/fragment/app/x;->D(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    check-cast v3, Lki;

    .line 72
    .line 73
    const/4 v4, 0x0

    .line 74
    const/4 v5, 0x1

    .line 75
    if-nez v3, :cond_2

    .line 76
    .line 77
    new-instance v3, Lki;

    .line 78
    .line 79
    invoke-direct {v3}, Lki;-><init>()V

    .line 80
    .line 81
    .line 82
    new-instance v6, Landroidx/fragment/app/a;

    .line 83
    .line 84
    invoke-direct {v6, p1}, Landroidx/fragment/app/a;-><init>(Landroidx/fragment/app/x;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v6, v4, v3, v1}, Landroidx/fragment/app/a;->c(ILandroidx/fragment/app/Fragment;Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v6, v5, v5}, Landroidx/fragment/app/a;->f(ZZ)I

    .line 91
    .line 92
    .line 93
    invoke-virtual {p1, v5}, Landroidx/fragment/app/x;->z(Z)Z

    .line 94
    .line 95
    .line 96
    invoke-virtual {p1}, Landroidx/fragment/app/x;->E()V

    .line 97
    .line 98
    .line 99
    :cond_2
    invoke-virtual {v3}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    if-nez p1, :cond_3

    .line 104
    .line 105
    const-string p0, "BiometricFragment"

    .line 106
    .line 107
    const-string p1, "Not launching prompt. Client activity was null."

    .line 108
    .line 109
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    return-object v0

    .line 113
    :cond_3
    iget-object v1, v3, Lki;->X:Lyi;

    .line 114
    .line 115
    iput-object p0, v1, Lyi;->f:Lsi;

    .line 116
    .line 117
    iget p0, p0, Lsi;->e:I

    .line 118
    .line 119
    const/16 v6, 0xff

    .line 120
    .line 121
    if-nez p0, :cond_4

    .line 122
    .line 123
    move p0, v6

    .line 124
    :cond_4
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 125
    .line 126
    const/16 v8, 0x1e

    .line 127
    .line 128
    if-ge v7, v8, :cond_5

    .line 129
    .line 130
    const/16 v7, 0xf

    .line 131
    .line 132
    if-ne p0, v7, :cond_5

    .line 133
    .line 134
    invoke-static {}, Lzy3;->a()Lri;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    iput-object p0, v1, Lyi;->g:Lri;

    .line 139
    .line 140
    goto :goto_0

    .line 141
    :cond_5
    iput-object v2, v1, Lyi;->g:Lri;

    .line 142
    .line 143
    :goto_0
    invoke-virtual {v3}, Lki;->k()Z

    .line 144
    .line 145
    .line 146
    move-result p0

    .line 147
    iget-object v1, v3, Lki;->X:Lyi;

    .line 148
    .line 149
    if-eqz p0, :cond_6

    .line 150
    .line 151
    const p0, 0x7f0f0061

    .line 152
    .line 153
    .line 154
    invoke-virtual {v3, p0}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    iput-object p0, v1, Lyi;->k:Ljava/lang/String;

    .line 159
    .line 160
    goto :goto_1

    .line 161
    :cond_6
    iput-object v2, v1, Lyi;->k:Ljava/lang/String;

    .line 162
    .line 163
    :goto_1
    invoke-virtual {v3}, Lki;->k()Z

    .line 164
    .line 165
    .line 166
    move-result p0

    .line 167
    if-eqz p0, :cond_7

    .line 168
    .line 169
    new-instance p0, Loi;

    .line 170
    .line 171
    new-instance v1, Lni;

    .line 172
    .line 173
    invoke-direct {v1, p1, v4}, Lni;-><init>(Landroid/content/Context;B)V

    .line 174
    .line 175
    .line 176
    invoke-direct {p0, v1}, Loi;-><init>(Lni;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {p0, v6}, Loi;->a(I)I

    .line 180
    .line 181
    .line 182
    move-result p0

    .line 183
    if-eqz p0, :cond_7

    .line 184
    .line 185
    iget-object p0, v3, Lki;->X:Lyi;

    .line 186
    .line 187
    iput-boolean v5, p0, Lyi;->n:Z

    .line 188
    .line 189
    invoke-virtual {v3}, Lki;->m()V

    .line 190
    .line 191
    .line 192
    return-object v0

    .line 193
    :cond_7
    iget-object p0, v3, Lki;->X:Lyi;

    .line 194
    .line 195
    iget-boolean p0, p0, Lyi;->p:Z

    .line 196
    .line 197
    if-eqz p0, :cond_8

    .line 198
    .line 199
    iget-object p0, v3, Lki;->W:Landroid/os/Handler;

    .line 200
    .line 201
    new-instance p1, Lji;

    .line 202
    .line 203
    invoke-direct {p1, v3}, Lji;-><init>(Lki;)V

    .line 204
    .line 205
    .line 206
    const-wide/16 v1, 0x258

    .line 207
    .line 208
    invoke-virtual {p0, p1, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 209
    .line 210
    .line 211
    return-object v0

    .line 212
    :cond_8
    invoke-virtual {v3}, Lki;->r()V

    .line 213
    .line 214
    .line 215
    return-object v0

    .line 216
    :cond_9
    const-string p0, "PromptInfo cannot be null."

    .line 217
    .line 218
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 219
    .line 220
    .line 221
    return-object v2

    .line 222
    :cond_a
    const-string p0, "Executor must not be null."

    .line 223
    .line 224
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    return-object v2
.end method

.method public final getContext()Lcom/oblador/keychain/resultHandler/CryptoContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCurrentActivity()Landroidx/fragment/app/r;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Landroidx/fragment/app/r;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    check-cast p0, Landroidx/fragment/app/r;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object p0, v1

    .line 16
    :goto_0
    if-eqz p0, :cond_1

    .line 17
    .line 18
    return-object p0

    .line 19
    :cond_1
    const-string p0, "Not assigned current activity"

    .line 20
    .line 21
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object v1
.end method

.method public getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getError()Ljava/lang/Throwable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getExecutor()Ljava/util/concurrent/Executor;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->executor:Ljava/util/concurrent/Executor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLOG_TAG()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPromptInfo()Lsi;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->promptInfo:Lsi;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReactContext()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStorage()Lcom/oblador/keychain/cipherStorage/CipherStorageBase;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 2
    .line 3
    return-object p0
.end method

.method public onAuthenticationError(ILjava/lang/CharSequence;)V
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-direct {p0, p1, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->mapBiometricPromptError(ILjava/lang/String;)Lcom/oblador/keychain/exceptions/KeychainException;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    iget-object p2, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p2, :cond_0

    .line 16
    .line 17
    invoke-virtual {p2}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getOperation()Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move-object p2, v0

    .line 23
    :goto_0
    const/4 v1, -0x1

    .line 24
    if-nez p2, :cond_1

    .line 25
    .line 26
    move v2, v1

    .line 27
    goto :goto_1

    .line 28
    :cond_1
    sget-object v2, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 29
    .line 30
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    aget v2, v2, v3

    .line 35
    .line 36
    :goto_1
    if-eq v2, v1, :cond_4

    .line 37
    .line 38
    const/4 v1, 0x1

    .line 39
    if-eq v2, v1, :cond_3

    .line 40
    .line 41
    const/4 v1, 0x2

    .line 42
    if-ne v2, v1, :cond_2

    .line 43
    .line 44
    invoke-virtual {p0, v0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :cond_2
    invoke-static {p2}, Loy3;->c(Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    throw v0

    .line 52
    :cond_3
    invoke-virtual {p0, v0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :cond_4
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 57
    .line 58
    const-string p1, "No operation context available"

    .line 59
    .line 60
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public onAuthenticationSucceeded(Lqi;)V
    .locals 12

    .line 1
    const-string v1, "No operation context available"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 p1, 0x2

    .line 7
    const/4 v2, 0x1

    .line 8
    const/4 v3, -0x1

    .line 9
    const/4 v4, 0x0

    .line 10
    :try_start_0
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 11
    .line 12
    if-eqz v0, :cond_4

    .line 13
    .line 14
    invoke-virtual {v0}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getOperation()Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    move v5, v3

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    sget-object v5, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    aget v5, v5, v6

    .line 29
    .line 30
    :goto_0
    if-eq v5, v3, :cond_3

    .line 31
    .line 32
    if-eq v5, v2, :cond_2

    .line 33
    .line 34
    if-ne v5, p1, :cond_1

    .line 35
    .line 36
    new-instance v6, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 37
    .line 38
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 39
    .line 40
    iget-object v5, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 41
    .line 42
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v5}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getKey()Ljava/security/Key;

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    iget-object v7, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 50
    .line 51
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v7}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getUsername()[B

    .line 55
    .line 56
    .line 57
    move-result-object v7

    .line 58
    invoke-virtual {v0, v5, v7}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase;->decryptBytes(Ljava/security/Key;[B)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v7

    .line 62
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 63
    .line 64
    iget-object v5, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 65
    .line 66
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v5}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getKey()Ljava/security/Key;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    iget-object v8, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 74
    .line 75
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v8}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getPassword()[B

    .line 79
    .line 80
    .line 81
    move-result-object v8

    .line 82
    invoke-virtual {v0, v5, v8}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase;->decryptBytes(Ljava/security/Key;[B)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v8

    .line 86
    const/4 v10, 0x4

    .line 87
    const/4 v11, 0x0

    .line 88
    const/4 v9, 0x0

    .line 89
    invoke-direct/range {v6 .. v11}, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;-><init>(Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p0, v6, v4}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V

    .line 93
    .line 94
    .line 95
    return-void

    .line 96
    :cond_1
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    throw v4

    .line 100
    :cond_2
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 101
    .line 102
    iget-object v5, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 103
    .line 104
    iget-object v6, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 105
    .line 106
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v6}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getKey()Ljava/security/Key;

    .line 110
    .line 111
    .line 112
    move-result-object v6

    .line 113
    new-instance v7, Ljava/lang/String;

    .line 114
    .line 115
    iget-object v8, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 116
    .line 117
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 118
    .line 119
    .line 120
    invoke-virtual {v8}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getUsername()[B

    .line 121
    .line 122
    .line 123
    move-result-object v8

    .line 124
    sget-object v9, Lr00;->a:Ljava/nio/charset/Charset;

    .line 125
    .line 126
    invoke-direct {v7, v8, v9}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v5, v6, v7}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase;->encryptString(Ljava/security/Key;Ljava/lang/String;)[B

    .line 130
    .line 131
    .line 132
    move-result-object v5

    .line 133
    iget-object v6, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 134
    .line 135
    iget-object v7, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 136
    .line 137
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v7}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getKey()Ljava/security/Key;

    .line 141
    .line 142
    .line 143
    move-result-object v7

    .line 144
    new-instance v8, Ljava/lang/String;

    .line 145
    .line 146
    iget-object v10, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 147
    .line 148
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v10}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getPassword()[B

    .line 152
    .line 153
    .line 154
    move-result-object v10

    .line 155
    invoke-direct {v8, v10, v9}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v6, v7, v8}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase;->encryptString(Ljava/security/Key;Ljava/lang/String;)[B

    .line 159
    .line 160
    .line 161
    move-result-object v6

    .line 162
    iget-object v7, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->storage:Lcom/oblador/keychain/cipherStorage/CipherStorageBase;

    .line 163
    .line 164
    invoke-direct {v0, v5, v6, v7}, Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;-><init>([B[BLcom/oblador/keychain/cipherStorage/CipherStorage;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {p0, v0, v4}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V

    .line 168
    .line 169
    .line 170
    return-void

    .line 171
    :cond_3
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 172
    .line 173
    invoke-static {v0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 174
    .line 175
    .line 176
    return-void

    .line 177
    :cond_4
    new-instance v0, Ljava/lang/NullPointerException;

    .line 178
    .line 179
    const-string v5, "Crypto context is not assigned yet."

    .line 180
    .line 181
    invoke-direct {v0, v5}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    throw v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 185
    :catchall_0
    move-exception v0

    .line 186
    iget-object v5, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 187
    .line 188
    if-eqz v5, :cond_5

    .line 189
    .line 190
    invoke-virtual {v5}, Lcom/oblador/keychain/resultHandler/CryptoContext;->getOperation()Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 191
    .line 192
    .line 193
    move-result-object v5

    .line 194
    goto :goto_1

    .line 195
    :cond_5
    move-object v5, v4

    .line 196
    :goto_1
    if-nez v5, :cond_6

    .line 197
    .line 198
    move v6, v3

    .line 199
    goto :goto_2

    .line 200
    :cond_6
    sget-object v6, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 201
    .line 202
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 203
    .line 204
    .line 205
    move-result v7

    .line 206
    aget v6, v6, v7

    .line 207
    .line 208
    :goto_2
    if-eq v6, v3, :cond_9

    .line 209
    .line 210
    if-eq v6, v2, :cond_8

    .line 211
    .line 212
    if-ne v6, p1, :cond_7

    .line 213
    .line 214
    invoke-virtual {p0, v4, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V

    .line 215
    .line 216
    .line 217
    goto :goto_3

    .line 218
    :cond_7
    invoke-static {v5}, Loy3;->c(Ljava/lang/Object;)V

    .line 219
    .line 220
    .line 221
    throw v4

    .line 222
    :cond_8
    invoke-virtual {p0, v4, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V

    .line 223
    .line 224
    .line 225
    goto :goto_3

    .line 226
    :cond_9
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 227
    .line 228
    invoke-static {p0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 229
    .line 230
    .line 231
    :goto_3
    return-void
.end method

.method public onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->lock:Ljava/util/concurrent/locks/ReentrantLock;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->lock()V

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->setDecryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->setError(Ljava/lang/Throwable;)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->condition:Ljava/util/concurrent/locks/Condition;

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/concurrent/locks/Condition;->signalAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 23
    .line 24
    .line 25
    throw p0
.end method

.method public onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->lock:Ljava/util/concurrent/locks/ReentrantLock;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->lock()V

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->setEncryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->setError(Ljava/lang/Throwable;)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->condition:Ljava/util/concurrent/locks/Condition;

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/concurrent/locks/Condition;->signalAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 23
    .line 24
    .line 25
    throw p0
.end method

.method public final setContext(Lcom/oblador/keychain/resultHandler/CryptoContext;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->context:Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 2
    .line 3
    return-void
.end method

.method public setDecryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setEncryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setError(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-void
.end method

.method public final setPromptInfo(Lsi;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->promptInfo:Lsi;

    .line 5
    .line 6
    return-void
.end method

.method public startAuthentication()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getCurrentActivity()Landroidx/fragment/app/r;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-virtual {v2}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_0

    .line 22
    .line 23
    new-instance v1, Ljw0;

    .line 24
    .line 25
    const/16 v2, 0x1b

    .line 26
    .line 27
    invoke-direct {v1, p0, v2}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->waitResult()V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_0
    invoke-virtual {p0, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->authenticateWithPrompt(Landroidx/fragment/app/r;)Lti;

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public waitResult()V
    .locals 2

    .line 1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 20
    .line 21
    const-string v1, "blocking thread. waiting for done UI operation."

    .line 22
    .line 23
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 24
    .line 25
    .line 26
    :try_start_0
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->lock:Ljava/util/concurrent/locks/ReentrantLock;

    .line 27
    .line 28
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->lock()V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    :try_start_1
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->condition:Ljava/util/concurrent/locks/Condition;

    .line 32
    .line 33
    invoke-interface {v1}, Ljava/util/concurrent/locks/Condition;->await()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    .line 35
    .line 36
    :try_start_2
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :catchall_0
    move-exception v1

    .line 41
    invoke-interface {v0}, Ljava/util/concurrent/locks/Lock;->unlock()V

    .line 42
    .line 43
    .line 44
    throw v1
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0

    .line 45
    :catch_0
    :goto_0
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->LOG_TAG:Ljava/lang/String;

    .line 46
    .line 47
    const-string v0, "unblocking thread."

    .line 48
    .line 49
    invoke-static {p0, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_0
    new-instance p0, Lcom/facebook/react/bridge/AssertionException;

    .line 54
    .line 55
    const-string v0, "method should not be executed from MAIN thread"

    .line 56
    .line 57
    invoke-direct {p0, v0}, Lcom/facebook/react/bridge/AssertionException;-><init>(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    throw p0
.end method
