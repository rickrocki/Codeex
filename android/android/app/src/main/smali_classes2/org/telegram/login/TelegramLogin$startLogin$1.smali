.class final Lorg/telegram/login/TelegramLogin$startLogin$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lorg/telegram/login/TelegramLogin;->startLogin(Landroid/content/Context;)V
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
    c = "org.telegram.login.TelegramLogin$startLogin$1"
    f = "TelegramLogin.kt"
    l = {
        0x39
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $cId:Ljava/lang/String;

.field final synthetic $challenge:Ljava/lang/String;

.field final synthetic $context:Landroid/content/Context;

.field final synthetic $rUri:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Context;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Landroid/content/Context;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$cId:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$rUri:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$challenge:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p4, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$context:Landroid/content/Context;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6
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
    new-instance v0, Lorg/telegram/login/TelegramLogin$startLogin$1;

    .line 2
    .line 3
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$cId:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$rUri:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$challenge:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$context:Landroid/content/Context;

    .line 10
    .line 11
    move-object v5, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lorg/telegram/login/TelegramLogin$startLogin$1;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Context;Lq60;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$startLogin$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$startLogin$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lorg/telegram/login/TelegramLogin$startLogin$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lorg/telegram/login/TelegramLogin$startLogin$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->label:I

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    const/4 v2, 0x1

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    if-eq v0, v2, :cond_1

    .line 11
    .line 12
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-object v1

    .line 18
    :cond_0
    sget-object p1, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 19
    .line 20
    iget-object v0, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$cId:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$rUri:Ljava/lang/String;

    .line 23
    .line 24
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$challenge:Ljava/lang/String;

    .line 25
    .line 26
    iput v2, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->label:I

    .line 27
    .line 28
    invoke-static {p1, v0, v3, v4, p0}, Lorg/telegram/login/TelegramLogin;->access$fetchInAppUrl(Lorg/telegram/login/TelegramLogin;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    sget-object v0, Lq70;->W:Lq70;

    .line 33
    .line 34
    if-ne p1, v0, :cond_1

    .line 35
    .line 36
    return-object v0

    .line 37
    :cond_1
    check-cast p1, Lorg/telegram/login/TelegramLogin$InAppResult;

    .line 38
    .line 39
    instance-of v0, p1, Lorg/telegram/login/TelegramLogin$InAppResult$Success;

    .line 40
    .line 41
    if-eqz v0, :cond_2

    .line 42
    .line 43
    sget-object v0, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 44
    .line 45
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$context:Landroid/content/Context;

    .line 46
    .line 47
    new-instance v2, Landroid/content/Intent;

    .line 48
    .line 49
    check-cast p1, Lorg/telegram/login/TelegramLogin$InAppResult$Success;

    .line 50
    .line 51
    invoke-virtual {p1}, Lorg/telegram/login/TelegramLogin$InAppResult$Success;->getTgUrl()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    const-string v3, "android.intent.action.VIEW"

    .line 60
    .line 61
    invoke-direct {v2, v3, p1}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    .line 62
    .line 63
    .line 64
    invoke-static {v0, v1, v2}, Lorg/telegram/login/TelegramLogin;->access$tryOpenIntent(Lorg/telegram/login/TelegramLogin;Landroid/content/Context;Landroid/content/Intent;)Z

    .line 65
    .line 66
    .line 67
    move-result p1

    .line 68
    if-nez p1, :cond_3

    .line 69
    .line 70
    iget-object p1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$context:Landroid/content/Context;

    .line 71
    .line 72
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$cId:Ljava/lang/String;

    .line 73
    .line 74
    iget-object v2, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$rUri:Ljava/lang/String;

    .line 75
    .line 76
    iget-object p0, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$challenge:Ljava/lang/String;

    .line 77
    .line 78
    invoke-static {v0, p1, v1, v2, p0}, Lorg/telegram/login/TelegramLogin;->access$openWebAuth(Lorg/telegram/login/TelegramLogin;Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_2
    instance-of v0, p1, Lorg/telegram/login/TelegramLogin$InAppResult$Error;

    .line 83
    .line 84
    if-eqz v0, :cond_4

    .line 85
    .line 86
    sget-object p1, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 87
    .line 88
    iget-object v0, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$context:Landroid/content/Context;

    .line 89
    .line 90
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$cId:Ljava/lang/String;

    .line 91
    .line 92
    iget-object v2, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$rUri:Ljava/lang/String;

    .line 93
    .line 94
    iget-object p0, p0, Lorg/telegram/login/TelegramLogin$startLogin$1;->$challenge:Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {p1, v0, v1, v2, p0}, Lorg/telegram/login/TelegramLogin;->access$openWebAuth(Lorg/telegram/login/TelegramLogin;Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    :cond_3
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 100
    .line 101
    return-object p0

    .line 102
    :cond_4
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 103
    .line 104
    .line 105
    throw v1
.end method
