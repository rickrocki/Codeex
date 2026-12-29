.class public final Lcom/dsh/mobile/DSHGoogleAuthModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/ActivityEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DSHGoogleAuthModule$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/dsh/mobile/DSHGoogleAuthModule$Companion;

.field public static final REQUEST_SIGN_IN:I = 0x5d01
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final TAG:Ljava/lang/String; = "DSHGoogleAuth"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private pendingSignIn:Lcom/facebook/react/bridge/Promise;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/DSHGoogleAuthModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/DSHGoogleAuthModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/DSHGoogleAuthModule;->Companion:Lcom/dsh/mobile/DSHGoogleAuthModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addActivityEventListener(Lcom/facebook/react/bridge/ActivityEventListener;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/DSHGoogleAuthModule;->getCurrentUser$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final accountPayload(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "idToken"

    .line 6
    .line 7
    invoke-interface {p0, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    iget-object p2, p1, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->Z:Ljava/lang/String;

    .line 11
    .line 12
    const-string v0, ""

    .line 13
    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    move-object p2, v0

    .line 17
    :cond_0
    const-string v1, "email"

    .line 18
    .line 19
    invoke-interface {p0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p1, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->X:Ljava/lang/String;

    .line 23
    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    move-object v0, p1

    .line 27
    :cond_1
    const-string p1, "sub"

    .line 28
    .line 29
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/Promise;Ljv2;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signOut$lambda$0(Lcom/facebook/react/bridge/Promise;Ljv2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Landroid/app/Activity;Lk11;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signIn$lambda$0(Landroid/app/Activity;Lk11;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final errorCode(I)Ljava/lang/String;
    .locals 0

    .line 1
    const/4 p0, 0x4

    .line 2
    if-eq p1, p0, :cond_2

    .line 3
    .line 4
    const/4 p0, 0x7

    .line 5
    if-eq p1, p0, :cond_1

    .line 6
    .line 7
    const/16 p0, 0xa

    .line 8
    .line 9
    if-eq p1, p0, :cond_0

    .line 10
    .line 11
    packed-switch p1, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    const-string p0, "E_GOOGLE_"

    .line 15
    .line 16
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    const-string p0, "E_IN_PROGRESS"

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_1
    const-string p0, "E_SIGN_IN_CANCELLED"

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_2
    const-string p0, "E_SIGN_IN_FAILED"

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_0
    const-string p0, "E_CONFIG"

    .line 31
    .line 32
    return-object p0

    .line 33
    :cond_1
    const-string p0, "E_NETWORK"

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_2
    const-string p0, "E_SIGN_IN_REQUIRED"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_data_0
    .packed-switch 0x30d4
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final finishWithError(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-object v1, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {v0, p1, p2, p3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method private static final getCurrentUser$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljv2;->h()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p2}, Ljv2;->e()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    check-cast p2, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    move-object p2, v1

    .line 19
    :goto_0
    if-eqz p2, :cond_1

    .line 20
    .line 21
    iget-object v0, p2, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->Y:Ljava/lang/String;

    .line 22
    .line 23
    goto :goto_1

    .line 24
    :cond_1
    move-object v0, v1

    .line 25
    :goto_1
    if-eqz p2, :cond_2

    .line 26
    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-nez v2, :cond_2

    .line 34
    .line 35
    invoke-direct {p1, p2, v0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->accountPayload(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_2
    invoke-interface {p0, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method private final readableMessage(Lc7;)Ljava/lang/String;
    .locals 1

    .line 1
    iget-object p0, p1, Lc7;->W:Lcom/google/android/gms/common/api/Status;

    .line 2
    .line 3
    iget p0, p0, Lcom/google/android/gms/common/api/Status;->W:I

    .line 4
    .line 5
    const/4 v0, 0x4

    .line 6
    if-eq p0, v0, :cond_5

    .line 7
    .line 8
    const/4 v0, 0x7

    .line 9
    if-eq p0, v0, :cond_4

    .line 10
    .line 11
    const/16 v0, 0xa

    .line 12
    .line 13
    if-eq p0, v0, :cond_3

    .line 14
    .line 15
    const/16 v0, 0x30d5

    .line 16
    .line 17
    if-eq p0, v0, :cond_2

    .line 18
    .line 19
    const/16 v0, 0x30d6

    .line 20
    .line 21
    if-eq p0, v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    if-nez p0, :cond_0

    .line 28
    .line 29
    iget-object p0, p1, Lc7;->W:Lcom/google/android/gms/common/api/Status;

    .line 30
    .line 31
    iget p0, p0, Lcom/google/android/gms/common/api/Status;->W:I

    .line 32
    .line 33
    const-string p1, "Google \u767b\u5f55\u5931\u8d25\uff08"

    .line 34
    .line 35
    const-string v0, "\uff09"

    .line 36
    .line 37
    invoke-static {p1, p0, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    :cond_0
    return-object p0

    .line 42
    :cond_1
    const-string p0, "\u5df2\u6709\u4e00\u6b21 Google \u767b\u5f55\u6b63\u5728\u8fdb\u884c"

    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_2
    const-string p0, "\u7528\u6237\u53d6\u6d88\u4e86 Google \u767b\u5f55"

    .line 46
    .line 47
    return-object p0

    .line 48
    :cond_3
    const-string p0, "Google \u767b\u5f55\u914d\u7f6e\u4e0d\u5bf9\uff1aclient id \u6216\u5305\u7b7e\u540d\u6307\u7eb9\u4e0e OAuth client \u4e0d\u5339\u914d"

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_4
    const-string p0, "\u7f51\u7edc\u4e0d\u53ef\u7528\uff0cGoogle \u767b\u5f55\u6ca1\u6709\u5b8c\u6210"

    .line 52
    .line 53
    return-object p0

    .line 54
    :cond_5
    const-string p0, "\u8fd8\u6ca1\u6709\u767b\u5f55 Google \u8d26\u53f7"

    .line 55
    .line 56
    return-object p0
.end method

.method private static final signIn$lambda$0(Landroid/app/Activity;Lk11;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-virtual {p1}, Lk11;->d()Landroid/content/Intent;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/16 p3, 0x5d01

    .line 9
    .line 10
    invoke-virtual {p0, p1, p3}, Landroid/app/Activity;->startActivityForResult(Landroid/content/Intent;I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :catch_0
    move-exception p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-nez p1, :cond_0

    .line 20
    .line 21
    const-string p1, "\u65e0\u6cd5\u62c9\u8d77 Google \u767b\u5f55"

    .line 22
    .line 23
    :cond_0
    const-string p3, "E_SIGN_IN_FAILED"

    .line 24
    .line 25
    invoke-direct {p2, p3, p1, p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->finishWithError(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final signInOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;
    .locals 14

    .line 1
    sget-object v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->g0:Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 2
    .line 3
    new-instance v1, Ljava/util/HashSet;

    .line 4
    .line 5
    new-instance v1, Ljava/util/HashMap;

    .line 6
    .line 7
    invoke-static {v0}, Lmv3;->f(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    new-instance v1, Ljava/util/HashSet;

    .line 11
    .line 12
    iget-object v2, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->X:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-direct {v1, v2}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 15
    .line 16
    .line 17
    iget-boolean v8, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->a0:Z

    .line 18
    .line 19
    iget-boolean v9, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->b0:Z

    .line 20
    .line 21
    iget-object v2, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->c0:Ljava/lang/String;

    .line 22
    .line 23
    iget-object v6, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->Y:Landroid/accounts/Account;

    .line 24
    .line 25
    iget-object v11, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->d0:Ljava/lang/String;

    .line 26
    .line 27
    iget-object v3, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->e0:Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-static {v3}, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->c(Ljava/util/ArrayList;)Ljava/util/HashMap;

    .line 30
    .line 31
    .line 32
    move-result-object v12

    .line 33
    iget-object v13, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->f0:Ljava/lang/String;

    .line 34
    .line 35
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->webClientId()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v10

    .line 39
    invoke-static {v10}, Lmv3;->c(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    const/4 v7, 0x1

    .line 43
    if-eqz v2, :cond_0

    .line 44
    .line 45
    invoke-virtual {v2, v10}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-nez p0, :cond_0

    .line 50
    .line 51
    const/4 p0, 0x0

    .line 52
    goto :goto_0

    .line 53
    :cond_0
    move p0, v7

    .line 54
    :goto_0
    const-string v0, "two different server client ids provided"

    .line 55
    .line 56
    invoke-static {v0, p0}, Lmv3;->a(Ljava/lang/String;Z)V

    .line 57
    .line 58
    .line 59
    sget-object p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->h0:Lcom/google/android/gms/common/api/Scope;

    .line 60
    .line 61
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    sget-object p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->k0:Lcom/google/android/gms/common/api/Scope;

    .line 65
    .line 66
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    if-eqz p0, :cond_1

    .line 71
    .line 72
    sget-object p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->j0:Lcom/google/android/gms/common/api/Scope;

    .line 73
    .line 74
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-eqz v0, :cond_1

    .line 79
    .line 80
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    :cond_1
    if-eqz v6, :cond_2

    .line 84
    .line 85
    invoke-virtual {v1}, Ljava/util/HashSet;->isEmpty()Z

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    if-nez p0, :cond_3

    .line 90
    .line 91
    :cond_2
    sget-object p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->i0:Lcom/google/android/gms/common/api/Scope;

    .line 92
    .line 93
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    :cond_3
    new-instance v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 97
    .line 98
    new-instance v5, Ljava/util/ArrayList;

    .line 99
    .line 100
    invoke-direct {v5, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 101
    .line 102
    .line 103
    const/4 v4, 0x3

    .line 104
    invoke-direct/range {v3 .. v13}, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;-><init>(ILjava/util/ArrayList;Landroid/accounts/Account;ZZZLjava/lang/String;Ljava/lang/String;Ljava/util/HashMap;Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    return-object v3
.end method

.method private static final signOut$lambda$0(Lcom/facebook/react/bridge/Promise;Ljv2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p1, 0x0

    .line 5
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final signOutOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->webClientId()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    sget-object p0, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->g0:Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signInOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method private final tokenStillGood(Ljava/lang/String;J)Z
    .locals 7

    .line 1
    const/4 p0, 0x1

    .line 2
    const/4 v0, 0x0

    .line 3
    :try_start_0
    new-array v1, p0, [C

    .line 4
    .line 5
    const/16 v2, 0x2e

    .line 6
    .line 7
    aput-char v2, v1, v0

    .line 8
    .line 9
    const/4 v2, 0x6

    .line 10
    invoke-static {p1, v1, v2}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    const/4 v2, 0x3

    .line 19
    if-ne v1, v2, :cond_0

    .line 20
    .line 21
    invoke-interface {p1, p0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    check-cast p1, Ljava/lang/String;

    .line 26
    .line 27
    const/16 v1, 0xb

    .line 28
    .line 29
    invoke-static {p1, v1}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    new-instance v1, Ljava/lang/String;

    .line 37
    .line 38
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 39
    .line 40
    invoke-direct {v1, p1, v2}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 41
    .line 42
    .line 43
    new-instance p1, Lorg/json/JSONObject;

    .line 44
    .line 45
    invoke-direct {p1, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 46
    .line 47
    .line 48
    const-string v1, "exp"

    .line 49
    .line 50
    const-wide/16 v2, 0x0

    .line 51
    .line 52
    invoke-virtual {p1, v1, v2, v3}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 53
    .line 54
    .line 55
    move-result-wide v1

    .line 56
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 57
    .line 58
    .line 59
    move-result-wide v3

    .line 60
    const-wide/16 v5, 0x3e8

    .line 61
    .line 62
    div-long/2addr v3, v5

    .line 63
    add-long/2addr v3, p2

    .line 64
    cmp-long p1, v1, v3

    .line 65
    .line 66
    if-lez p1, :cond_0

    .line 67
    .line 68
    return p0

    .line 69
    :catch_0
    :cond_0
    return v0
.end method

.method public static synthetic tokenStillGood$default(Lcom/dsh/mobile/DSHGoogleAuthModule;Ljava/lang/String;JILjava/lang/Object;)Z
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x2

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const-wide/16 p2, 0x3c

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/DSHGoogleAuthModule;->tokenStillGood(Ljava/lang/String;J)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method private final webClientId()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "631810100864-t5ij27aqdffhpialiersma4t1pl6r132.apps.googleusercontent.com"

    .line 2
    .line 3
    return-object p0
.end method


# virtual methods
.method public final getCurrentUser(Lcom/facebook/react/bridge/Promise;)V
    .locals 9
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->webClientId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const/4 v1, 0x0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 20
    .line 21
    invoke-static {v0}, Lag3;->T(Landroid/content/Context;)Lag3;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    monitor-enter v2

    .line 26
    :try_start_0
    iget-object v0, v2, Lag3;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    monitor-exit v2

    .line 31
    if-nez v0, :cond_1

    .line 32
    .line 33
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    iget-object v4, v0, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->Y:Ljava/lang/String;

    .line 38
    .line 39
    if-eqz v4, :cond_2

    .line 40
    .line 41
    invoke-static {v4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    if-nez v1, :cond_2

    .line 46
    .line 47
    const/4 v7, 0x2

    .line 48
    const/4 v8, 0x0

    .line 49
    const-wide/16 v5, 0x0

    .line 50
    .line 51
    move-object v3, p0

    .line 52
    invoke-static/range {v3 .. v8}, Lcom/dsh/mobile/DSHGoogleAuthModule;->tokenStillGood$default(Lcom/dsh/mobile/DSHGoogleAuthModule;Ljava/lang/String;JILjava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    if-eqz p0, :cond_3

    .line 57
    .line 58
    invoke-direct {v3, v0, v4}, Lcom/dsh/mobile/DSHGoogleAuthModule;->accountPayload(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :cond_2
    move-object v3, p0

    .line 67
    :cond_3
    iget-object p0, v3, Lcom/dsh/mobile/DSHGoogleAuthModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 68
    .line 69
    invoke-direct {v3}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signInOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-static {p0, v0}, Lk14;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Lk11;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    invoke-virtual {p0}, Lk11;->g()Lf24;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    new-instance v0, Lql;

    .line 82
    .line 83
    const/4 v1, 0x2

    .line 84
    invoke-direct {v0, p1, v3, v1}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p0, v0}, Lf24;->a(Lcz1;)Lf24;

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :goto_0
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    throw p0

    .line 93
    :catchall_0
    move-exception v0

    .line 94
    move-object p0, v0

    .line 95
    goto :goto_0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHGoogleAuth"

    .line 2
    .line 3
    return-object p0
.end method

.method public onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 4

    .line 1
    const-string p3, "DSHGoogleAuth"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/16 p1, 0x5d01

    .line 7
    .line 8
    if-ne p2, p1, :cond_0

    .line 9
    .line 10
    iget-object p1, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 11
    .line 12
    if-nez p1, :cond_1

    .line 13
    .line 14
    :cond_0
    return-void

    .line 15
    :cond_1
    const/4 p2, 0x0

    .line 16
    iput-object p2, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 17
    .line 18
    :try_start_0
    invoke-static {p4}, Lk14;->b(Landroid/content/Intent;)Lf24;

    .line 19
    .line 20
    .line 21
    move-result-object p4

    .line 22
    invoke-virtual {p4}, Lf24;->f()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p4

    .line 26
    check-cast p4, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 27
    .line 28
    if-eqz p4, :cond_2

    .line 29
    .line 30
    iget-object p2, p4, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->Y:Ljava/lang/String;

    .line 31
    .line 32
    :cond_2
    if-eqz p4, :cond_3

    .line 33
    .line 34
    if-eqz p2, :cond_3

    .line 35
    .line 36
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    if-nez v0, :cond_3

    .line 41
    .line 42
    invoke-direct {p0, p4, p2}, Lcom/dsh/mobile/DSHGoogleAuthModule;->accountPayload(Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_3
    const-string p2, "signIn \u6210\u529f\u4f46\u6ca1\u62ff\u5230 idToken\uff08Web client id \u4e0e\u5305\u7b7e\u540d\u6307\u7eb9\u662f\u5426\u5728\u540c\u4e00\u9879\u76ee\uff09"

    .line 51
    .line 52
    invoke-static {p3, p2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 53
    .line 54
    .line 55
    const-string p2, "E_NO_ID_TOKEN"

    .line 56
    .line 57
    const-string p4, "Google \u6ca1\u6709\u8fd4\u56de idToken\uff1a\u68c0\u67e5 Web client id \u4e0e\u5305\u7b7e\u540d\u6307\u7eb9\u662f\u5426\u5728\u8fd9\u4e2a client \u91cc\u767b\u8bb0"

    .line 58
    .line 59
    invoke-interface {p1, p2, p4}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Lc7; {:try_start_0 .. :try_end_0} :catch_0

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :catch_0
    move-exception p2

    .line 64
    iget-object p4, p2, Lc7;->W:Lcom/google/android/gms/common/api/Status;

    .line 65
    .line 66
    iget v0, p4, Lcom/google/android/gms/common/api/Status;->W:I

    .line 67
    .line 68
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    new-instance v2, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string v3, "signIn \u5931\u8d25\uff1astatusCode="

    .line 75
    .line 76
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    const-string v0, " message="

    .line 83
    .line 84
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    invoke-static {p3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 95
    .line 96
    .line 97
    iget p3, p4, Lcom/google/android/gms/common/api/Status;->W:I

    .line 98
    .line 99
    invoke-direct {p0, p3}, Lcom/dsh/mobile/DSHGoogleAuthModule;->errorCode(I)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p3

    .line 103
    invoke-direct {p0, p2}, Lcom/dsh/mobile/DSHGoogleAuthModule;->readableMessage(Lc7;)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    invoke-interface {p1, p3, p0, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 108
    .line 109
    .line 110
    return-void
.end method

.method public onNewIntent(Landroid/content/Intent;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public bridge onUserLeaveHint(Landroid/app/Activity;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/facebook/react/bridge/ActivityEventListener;->onUserLeaveHint(Landroid/app/Activity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final signIn(Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const-string p0, "E_IN_PROGRESS"

    .line 9
    .line 10
    const-string v0, "\u5df2\u6709\u4e00\u6b21 Google \u767b\u5f55\u6b63\u5728\u8fdb\u884c"

    .line 11
    .line 12
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->webClientId()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-nez v0, :cond_1

    .line 25
    .line 26
    const-string p0, "E_NO_CLIENT_ID"

    .line 27
    .line 28
    const-string v0, "\u5305\u5185\u6ca1\u6709 Google Web client id\uff08Gradle \u5c5e\u6027 googleWebClientId \u6216\u73af\u5883\u53d8\u91cf DSH_GOOGLE_WEB_CLIENT_ID \u4e3a\u7a7a\uff09"

    .line 29
    .line 30
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    if-nez v0, :cond_2

    .line 43
    .line 44
    const-string p0, "E_NO_ACTIVITY"

    .line 45
    .line 46
    const-string v0, "\u5f53\u524d\u6ca1\u6709\u53ef\u7528\u7684 Activity\uff0c\u65e0\u6cd5\u62c9\u8d77 Google \u767b\u5f55"

    .line 47
    .line 48
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_2
    iput-object p1, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->pendingSignIn:Lcom/facebook/react/bridge/Promise;

    .line 53
    .line 54
    iget-object p1, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 55
    .line 56
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signInOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-static {p1, v1}, Lk14;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Lk11;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-virtual {p1}, Lk11;->f()Lf24;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    new-instance v2, Lu80;

    .line 69
    .line 70
    invoke-direct {v2, v0, p1, p0}, Lu80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v1, v2}, Lf24;->a(Lcz1;)Lf24;

    .line 74
    .line 75
    .line 76
    return-void
.end method

.method public final signOut(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/DSHGoogleAuthModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/dsh/mobile/DSHGoogleAuthModule;->signOutOptions()Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-static {v0, p0}, Lk14;->a(Landroid/content/Context;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)Lk11;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Lk11;->f()Lf24;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    new-instance v0, Lb70;

    .line 19
    .line 20
    const/4 v1, 0x4

    .line 21
    invoke-direct {v0, p1, v1}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, v0}, Lf24;->a(Lcz1;)Lf24;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :catch_0
    move-exception p0

    .line 29
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    if-nez v0, :cond_0

    .line 34
    .line 35
    const-string v0, "\u9000\u51fa Google \u767b\u5f55\u5931\u8d25"

    .line 36
    .line 37
    :cond_0
    const-string v1, "E_SIGN_OUT"

    .line 38
    .line 39
    invoke-interface {p1, v1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method
