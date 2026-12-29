.class final Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lorg/telegram/login/TelegramLogin;->handleLoginResponse(Landroid/net/Uri;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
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
    c = "org.telegram.login.TelegramLogin$handleLoginResponse$1"
    f = "TelegramLogin.kt"
    l = {
        0x62
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $cId:Ljava/lang/String;

.field final synthetic $code:Ljava/lang/String;

.field final synthetic $onError:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field final synthetic $onSuccess:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field final synthetic $rUri:Ljava/lang/String;

.field final synthetic $verifier:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$code:Ljava/lang/String;

    iput-object p2, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$cId:Ljava/lang/String;

    iput-object p3, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$rUri:Ljava/lang/String;

    iput-object p4, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$verifier:Ljava/lang/String;

    iput-object p5, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onSuccess:Lkotlin/jvm/functions/Function1;

    iput-object p6, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onError:Lkotlin/jvm/functions/Function1;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p7}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 8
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
    new-instance v0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;

    .line 2
    .line 3
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$code:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$cId:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$rUri:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$verifier:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onSuccess:Lkotlin/jvm/functions/Function1;

    .line 12
    .line 13
    iget-object v6, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onError:Lkotlin/jvm/functions/Function1;

    .line 14
    .line 15
    move-object v7, p2

    .line 16
    invoke-direct/range {v0 .. v7}, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lq60;)V

    .line 17
    .line 18
    .line 19
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 8

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->label:I

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    const/4 v2, 0x1

    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    if-ne v0, v2, :cond_0

    .line 11
    .line 12
    move-object v7, p0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 15
    .line 16
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_1
    move p1, v2

    .line 21
    sget-object v2, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 22
    .line 23
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$code:Ljava/lang/String;

    .line 24
    .line 25
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$cId:Ljava/lang/String;

    .line 26
    .line 27
    iget-object v5, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$rUri:Ljava/lang/String;

    .line 28
    .line 29
    iget-object v6, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$verifier:Ljava/lang/String;

    .line 30
    .line 31
    iput p1, p0, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->label:I

    .line 32
    .line 33
    move-object v7, p0

    .line 34
    invoke-static/range {v2 .. v7}, Lorg/telegram/login/TelegramLogin;->access$exchangeCode(Lorg/telegram/login/TelegramLogin;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    sget-object p0, Lq70;->W:Lq70;

    .line 39
    .line 40
    if-ne p1, p0, :cond_2

    .line 41
    .line 42
    return-object p0

    .line 43
    :cond_2
    :goto_0
    check-cast p1, Lorg/telegram/login/TelegramLogin$TokenResult;

    .line 44
    .line 45
    instance-of p0, p1, Lorg/telegram/login/TelegramLogin$TokenResult$Success;

    .line 46
    .line 47
    if-eqz p0, :cond_3

    .line 48
    .line 49
    invoke-static {v1}, Lorg/telegram/login/TelegramLogin;->access$setCodeVerifier$p(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    iget-object p0, v7, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onSuccess:Lkotlin/jvm/functions/Function1;

    .line 53
    .line 54
    new-instance v0, Lorg/telegram/login/LoginData;

    .line 55
    .line 56
    check-cast p1, Lorg/telegram/login/TelegramLogin$TokenResult$Success;

    .line 57
    .line 58
    invoke-virtual {p1}, Lorg/telegram/login/TelegramLogin$TokenResult$Success;->getIdToken()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-direct {v0, p1}, Lorg/telegram/login/LoginData;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    invoke-interface {p0, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_3
    instance-of p0, p1, Lorg/telegram/login/TelegramLogin$TokenResult$Error;

    .line 70
    .line 71
    if-eqz p0, :cond_4

    .line 72
    .line 73
    iget-object p0, v7, Lorg/telegram/login/TelegramLogin$handleLoginResponse$1;->$onError:Lkotlin/jvm/functions/Function1;

    .line 74
    .line 75
    new-instance v0, Lorg/telegram/login/LoginError;

    .line 76
    .line 77
    check-cast p1, Lorg/telegram/login/TelegramLogin$TokenResult$Error;

    .line 78
    .line 79
    invoke-virtual {p1}, Lorg/telegram/login/TelegramLogin$TokenResult$Error;->getMessage()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    invoke-direct {v0, p1}, Lorg/telegram/login/LoginError;-><init>(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-interface {p0, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 90
    .line 91
    return-object p0

    .line 92
    :cond_4
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    throw v1
.end method
