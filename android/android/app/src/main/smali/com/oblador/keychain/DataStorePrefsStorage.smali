.class public final Lcom/oblador/keychain/DataStorePrefsStorage;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/oblador/keychain/PrefsStorageBase;


# static fields
.field static final synthetic $$delegatedProperties:[Lqj1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lqj1;"
        }
    .end annotation
.end field


# instance fields
.field private final coroutineScope:Lp70;

.field private final prefs:Lr90;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lr90;"
        }
    .end annotation
.end field

.field private final prefs$delegate:Lya2;


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    new-instance v0, Ly62;

    .line 2
    .line 3
    const/4 v5, 0x0

    .line 4
    sget-object v1, Lym;->NO_RECEIVER:Ljava/lang/Object;

    .line 5
    .line 6
    const-class v2, Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 7
    .line 8
    const-string v3, "prefs"

    .line 9
    .line 10
    const-string v4, "getPrefs(Landroid/content/Context;)Landroidx/datastore/core/DataStore;"

    .line 11
    .line 12
    invoke-direct/range {v0 .. v5}, Lz62;-><init>(Ljava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 13
    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    new-array v1, v1, [Lqj1;

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    aput-object v0, v1, v2

    .line 20
    .line 21
    sput-object v1, Lcom/oblador/keychain/DataStorePrefsStorage;->$$delegatedProperties:[Lqj1;

    .line 22
    .line 23
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lp70;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->coroutineScope:Lp70;

    .line 11
    .line 12
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$prefs$2;

    .line 13
    .line 14
    invoke-direct {v0, p0}, Lcom/oblador/keychain/DataStorePrefsStorage$prefs$2;-><init>(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    new-instance v1, Lc42;

    .line 18
    .line 19
    invoke-direct {v1, p2, v0}, Lc42;-><init>(Lp70;Lkotlin/jvm/functions/Function1;)V

    .line 20
    .line 21
    .line 22
    iput-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->prefs$delegate:Lya2;

    .line 23
    .line 24
    invoke-direct {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefs(Landroid/content/Context;)Lr90;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    iput-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->prefs:Lr90;

    .line 29
    .line 30
    return-void
.end method

.method public static final synthetic access$getPrefs$p(Lcom/oblador/keychain/DataStorePrefsStorage;)Lr90;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->prefs:Lr90;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$sharedPreferencesMigration(Lcom/oblador/keychain/DataStorePrefsStorage;Landroid/content/Context;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage;->sharedPreferencesMigration(Landroid/content/Context;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final callSuspendable(Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function1;",
            ")TT;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->coroutineScope:Lp70;

    .line 2
    .line 3
    invoke-interface {p0}, Lp70;->f()Lg70;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$callSuspendable$1;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, p1, v1}, Lcom/oblador/keychain/DataStorePrefsStorage$callSuspendable$1;-><init>(Lkotlin/jvm/functions/Function1;Lq60;)V

    .line 11
    .line 12
    .line 13
    invoke-static {p0, v0}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private final getPrefs(Landroid/content/Context;)Lr90;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Lr90;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage;->prefs$delegate:Lya2;

    .line 2
    .line 3
    sget-object v0, Lcom/oblador/keychain/DataStorePrefsStorage;->$$delegatedProperties:[Lqj1;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    aget-object v0, v0, v1

    .line 7
    .line 8
    invoke-interface {p0, p1, v0}, Lya2;->getValue(Ljava/lang/Object;Lqj1;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lr90;

    .line 13
    .line 14
    return-object p0
.end method

.method private final getPrefsData()Lf42;
    .locals 2

    .line 1
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, v1}, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;-><init>(Lcom/oblador/keychain/DataStorePrefsStorage;Lq60;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, v0}, Lcom/oblador/keychain/DataStorePrefsStorage;->callSuspendable(Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lf42;

    .line 12
    .line 13
    return-object p0
.end method

.method private final sharedPreferencesMigration(Landroid/content/Context;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "Lkl2;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object p0, Lll2;->a:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    new-instance v0, Lkl2;

    .line 10
    .line 11
    new-instance v1, Llc;

    .line 12
    .line 13
    const/16 v2, 0xb

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    invoke-direct {v1, p0, v3, v2}, Llc;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 17
    .line 18
    .line 19
    new-instance p0, Lp22;

    .line 20
    .line 21
    const/4 v2, 0x3

    .line 22
    invoke-direct {p0, v2, v3}, Lp22;-><init>(ILq60;)V

    .line 23
    .line 24
    .line 25
    sget-object v2, Lml2;->a:Ljava/util/LinkedHashSet;

    .line 26
    .line 27
    invoke-direct {v0, p1, v2, v1, p0}, Lkl2;-><init>(Landroid/content/Context;Ljava/util/Set;Llc;Lp22;)V

    .line 28
    .line 29
    .line 30
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method


# virtual methods
.method public getAllServices()Ljava/util/Set;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/oblador/keychain/CredentialMetadata;->INSTANCE:Lcom/oblador/keychain/CredentialMetadata;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {v0, p0}, Lcom/oblador/keychain/CredentialMetadata;->services(Lf42;)Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    sget-object v0, Lcom/oblador/keychain/PrefsStorageBase;->Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 9
    .line 10
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForUsername(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-static {v1}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {p0, v1}, Lf42;->b(Ld42;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    check-cast v1, Ljava/lang/String;

    .line 23
    .line 24
    if-eqz v1, :cond_0

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForPassword(Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-static {v2}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    invoke-virtual {p0, v2}, Lf42;->b(Ld42;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    check-cast v2, Ljava/lang/String;

    .line 39
    .line 40
    if-eqz v2, :cond_0

    .line 41
    .line 42
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForCipherStorage(Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-static {v0}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-virtual {p0, v0}, Lf42;->b(Ld42;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    check-cast v0, Ljava/lang/String;

    .line 55
    .line 56
    if-nez v0, :cond_1

    .line 57
    .line 58
    :cond_0
    const/4 p0, 0x0

    .line 59
    return-object p0

    .line 60
    :cond_1
    new-instance v3, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 61
    .line 62
    const/4 v4, 0x0

    .line 63
    invoke-static {v1, v4}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-static {v2, v4}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    const-string v4, ":a"

    .line 72
    .line 73
    invoke-virtual {p1, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    new-instance v4, Ld42;

    .line 78
    .line 79
    invoke-direct {v4, p1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0, v4}, Lf42;->b(Ld42;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    check-cast p0, Ljava/lang/Integer;

    .line 87
    .line 88
    invoke-direct {v3, v0, v1, v2, p0}, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;-><init>(Ljava/lang/String;[B[BLjava/lang/Integer;)V

    .line 89
    .line 90
    .line 91
    return-object v3
.end method

.method public getInternetServers(Z)Ljava/util/Set;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(Z)",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/oblador/keychain/CredentialMetadata;->INSTANCE:Lcom/oblador/keychain/CredentialMetadata;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {v0, p0, p1}, Lcom/oblador/keychain/CredentialMetadata;->internetServers(Lf42;Z)Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public getUsedCipherNames()Ljava/util/Set;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Lf42;->a()Ljava/util/Map;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v1}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    new-instance v2, Ljava/util/ArrayList;

    .line 19
    .line 20
    const/16 v3, 0xa

    .line 21
    .line 22
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 27
    .line 28
    .line 29
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    if-eqz v3, :cond_0

    .line 38
    .line 39
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    check-cast v3, Ld42;

    .line 44
    .line 45
    iget-object v3, v3, Ld42;->a:Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    const/4 v3, 0x0

    .line 56
    :cond_1
    :goto_1
    if-ge v3, v1, :cond_2

    .line 57
    .line 58
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    add-int/lit8 v3, v3, 0x1

    .line 63
    .line 64
    check-cast v4, Ljava/lang/String;

    .line 65
    .line 66
    sget-object v5, Lcom/oblador/keychain/PrefsStorageBase;->Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 67
    .line 68
    invoke-virtual {v5, v4}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->isKeyForCipherStorage(Ljava/lang/String;)Z

    .line 69
    .line 70
    .line 71
    move-result v5

    .line 72
    if-eqz v5, :cond_1

    .line 73
    .line 74
    invoke-direct {p0}, Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-static {v4}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 79
    .line 80
    .line 81
    move-result-object v4

    .line 82
    invoke-virtual {v5, v4}, Lf42;->b(Ld42;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    check-cast v4, Ljava/lang/String;

    .line 87
    .line 88
    invoke-virtual {v0, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_2
    return-object v0
.end method

.method public removeEntry(Ljava/lang/String;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/oblador/keychain/PrefsStorageBase;->Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForUsername(Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-static {v1}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 11
    .line 12
    .line 13
    move-result-object v4

    .line 14
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForPassword(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-static {v1}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForCipherStorage(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-static {v0}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 27
    .line 28
    .line 29
    move-result-object v6

    .line 30
    new-instance v2, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;

    .line 31
    .line 32
    const/4 v8, 0x0

    .line 33
    move-object v3, p0

    .line 34
    move-object v7, p1

    .line 35
    invoke-direct/range {v2 .. v8}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;-><init>(Lcom/oblador/keychain/DataStorePrefsStorage;Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V

    .line 36
    .line 37
    .line 38
    invoke-direct {v3, v2}, Lcom/oblador/keychain/DataStorePrefsStorage;->callSuspendable(Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public storeEncryptedEntry(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/oblador/keychain/PrefsStorageBase;->Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForUsername(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-static {v1}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForPassword(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-static {v1}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {v0, p1}, Lcom/oblador/keychain/PrefsStorageBase$Companion;->getKeyForCipherStorage(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {v0}, Ltv3;->a(Ljava/lang/String;)Ld42;

    .line 30
    .line 31
    .line 32
    move-result-object v5

    .line 33
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1;

    .line 34
    .line 35
    const/4 v9, 0x0

    .line 36
    move-object v1, p0

    .line 37
    move-object v6, p1

    .line 38
    move-object v3, p2

    .line 39
    move-object v7, p3

    .line 40
    move-object v8, p4

    .line 41
    invoke-direct/range {v0 .. v9}, Lcom/oblador/keychain/DataStorePrefsStorage$storeEncryptedEntry$1;-><init>(Lcom/oblador/keychain/DataStorePrefsStorage;Ld42;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ld42;Ld42;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/String;Lq60;)V

    .line 42
    .line 43
    .line 44
    invoke-direct {p0, v0}, Lcom/oblador/keychain/DataStorePrefsStorage;->callSuspendable(Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    return-void
.end method
