.class final Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.oblador.keychain.DataStorePrefsStorage$storeEncryptedEntry$1$1"
    f = "DataStorePrefsStorage.kt"
    l = {}
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $authenticators:Ljava/lang/Integer;

.field final synthetic $credentialKind:Ljava/lang/String;

.field final synthetic $encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

.field final synthetic $keyForCipherStorage:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $keyForPassword:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $keyForUsername:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $service:Ljava/lang/String;

.field synthetic L$0:Ljava/lang/Object;

.field label:I


# direct methods
.method public constructor <init>(Ld42;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ld42;Ld42;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/String;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ld42;",
            "Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;",
            "Ld42;",
            "Ld42;",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            "Ljava/lang/String;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForUsername:Ld42;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForPassword:Ld42;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$service:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$authenticators:Ljava/lang/Integer;

    .line 12
    .line 13
    iput-object p7, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$credentialKind:Ljava/lang/String;

    .line 14
    .line 15
    const/4 p1, 0x2

    .line 16
    invoke-direct {p0, p1, p8}, Lht2;-><init>(ILq60;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForUsername:Ld42;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForPassword:Ld42;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$service:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$authenticators:Ljava/lang/Integer;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$credentialKind:Ljava/lang/String;

    .line 16
    .line 17
    move-object v8, p2

    .line 18
    invoke-direct/range {v0 .. v8}, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;-><init>(Ld42;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ld42;Ld42;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/String;Lq60;)V

    .line 19
    .line 20
    .line 21
    iput-object p1, v0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->L$0:Ljava/lang/Object;

    .line 22
    .line 23
    return-object v0
.end method

.method public final invoke(Ldu1;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ldu1;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Ldu1;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->invoke(Ldu1;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->L$0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldu1;

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    iget p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->label:I

    .line 9
    .line 10
    if-nez p1, :cond_2

    .line 11
    .line 12
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForUsername:Ld42;

    .line 13
    .line 14
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 15
    .line 16
    invoke-virtual {v1}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getUsername()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, [B

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    invoke-static {v1, v2}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, p1, v1}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForPassword:Ld42;

    .line 37
    .line 38
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 39
    .line 40
    invoke-virtual {v1}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getPassword()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    check-cast v1, [B

    .line 45
    .line 46
    invoke-static {v1, v2}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0, p1, v1}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 57
    .line 58
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 59
    .line 60
    invoke-virtual {v1}, Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;->getCipherName()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0, p1, v1}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$service:Ljava/lang/String;

    .line 71
    .line 72
    const-string v1, ":a"

    .line 73
    .line 74
    invoke-static {p1, v1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    new-instance v1, Ld42;

    .line 79
    .line 80
    invoke-direct {v1, p1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$authenticators:Ljava/lang/Integer;

    .line 84
    .line 85
    if-nez p1, :cond_0

    .line 86
    .line 87
    invoke-virtual {v0, v1}, Ldu1;->d(Ld42;)V

    .line 88
    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_0
    invoke-virtual {v0, v1, p1}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    :goto_0
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$service:Ljava/lang/String;

    .line 95
    .line 96
    const-string v1, ":k"

    .line 97
    .line 98
    invoke-static {p1, v1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    new-instance v1, Ld42;

    .line 103
    .line 104
    invoke-direct {v1, p1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1$1;->$credentialKind:Ljava/lang/String;

    .line 108
    .line 109
    if-nez p0, :cond_1

    .line 110
    .line 111
    invoke-virtual {v0, v1}, Ldu1;->d(Ld42;)V

    .line 112
    .line 113
    .line 114
    goto :goto_1

    .line 115
    :cond_1
    invoke-virtual {v0, v1, p0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 116
    .line 117
    .line 118
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 119
    .line 120
    return-object p0

    .line 121
    :cond_2
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 122
    .line 123
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    const/4 p0, 0x0

    .line 127
    return-object p0
.end method
