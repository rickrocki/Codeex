.class public final Lv82;
.super Lcom/facebook/react/bridge/BaseActivityEventListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:Lcom/reactnativegooglesignin/RNGoogleSigninModule;


# direct methods
.method public constructor <init>(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lv82;->W:Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/facebook/react/bridge/BaseActivityEventListener;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 3

    .line 1
    const/16 p1, 0x2329

    .line 2
    .line 3
    iget-object p0, p0, Lv82;->W:Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 4
    .line 5
    if-ne p2, p1, :cond_0

    .line 6
    .line 7
    invoke-static {p4}, Lk14;->b(Landroid/content/Intent;)Lf24;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->f(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lx62;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    invoke-static {p0, p1, p2}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->i(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lf24;Lx62;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const p1, 0xd02e

    .line 20
    .line 21
    .line 22
    const/4 p4, 0x0

    .line 23
    const-string v0, "cannot reject promise because it\'s null"

    .line 24
    .line 25
    const-string v1, "RNGoogleSignin"

    .line 26
    .line 27
    const/4 v2, -0x1

    .line 28
    if-ne p2, p1, :cond_3

    .line 29
    .line 30
    if-ne p3, v2, :cond_1

    .line 31
    .line 32
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->j(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->g(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lx62;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    iget-object p1, p0, Lx62;->b:Ljava/lang/String;

    .line 41
    .line 42
    iget-object p2, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 43
    .line 44
    if-nez p2, :cond_2

    .line 45
    .line 46
    invoke-static {v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_2
    iput-object p4, p0, Lx62;->b:Ljava/lang/String;

    .line 51
    .line 52
    iput-object p4, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 53
    .line 54
    const-string p0, "Failed authentication recovery attempt, probably user-rejected."

    .line 55
    .line 56
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :cond_3
    const p1, 0xd02f

    .line 61
    .line 62
    .line 63
    if-ne p2, p1, :cond_6

    .line 64
    .line 65
    if-ne p3, v2, :cond_4

    .line 66
    .line 67
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->f(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lx62;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    sget-object p1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 72
    .line 73
    invoke-virtual {p0, p1}, Lx62;->b(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :cond_4
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->f(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lx62;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    iget-object p1, p0, Lx62;->b:Ljava/lang/String;

    .line 82
    .line 83
    iget-object p2, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 84
    .line 85
    if-nez p2, :cond_5

    .line 86
    .line 87
    invoke-static {v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :cond_5
    iput-object p4, p0, Lx62;->b:Ljava/lang/String;

    .line 92
    .line 93
    iput-object p4, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 94
    .line 95
    const-string p0, "Failed to add scopes."

    .line 96
    .line 97
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    :cond_6
    return-void
.end method
