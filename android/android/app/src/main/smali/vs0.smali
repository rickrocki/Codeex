.class public final Lvs0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:Lp30;

.field public final synthetic Y:S


# direct methods
.method public constructor <init>(Lp30;JLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lvs0;->X:Lp30;

    .line 2
    .line 3
    long-to-int p1, p2

    .line 4
    iput-short p1, p0, Lvs0;->Y:S

    .line 5
    .line 6
    const/4 p1, 0x2

    .line 7
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lvs0;

    .line 2
    .line 3
    iget-short v0, p0, Lvs0;->Y:S

    .line 4
    .line 5
    int-to-long v0, v0

    .line 6
    iget-object p0, p0, Lvs0;->X:Lp30;

    .line 7
    .line 8
    invoke-direct {p1, p0, v0, v1, p2}, Lvs0;-><init>(Lp30;JLq60;)V

    .line 9
    .line 10
    .line 11
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lvs0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lvs0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lvs0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-short v0, p0, Lvs0;->Y:S

    .line 2
    .line 3
    int-to-long v0, v0

    .line 4
    iget-boolean v2, p0, Lvs0;->W:Z

    .line 5
    .line 6
    const/4 v3, 0x1

    .line 7
    const-string v4, "CXCP"

    .line 8
    .line 9
    if-eqz v2, :cond_1

    .line 10
    .line 11
    if-ne v2, v3, :cond_0

    .line 12
    .line 13
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 18
    .line 19
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return-object p0

    .line 24
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_2

    .line 32
    .line 33
    const-string p1, "applyScreenFlash: Waiting for ScreenFlashListener to be completed"

    .line 34
    .line 35
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 36
    .line 37
    .line 38
    :cond_2
    iput-boolean v3, p0, Lvs0;->W:Z

    .line 39
    .line 40
    iget-object p1, p0, Lvs0;->X:Lp30;

    .line 41
    .line 42
    invoke-static {v0, v1, p0, p1}, Lpy3;->c(JLs60;Lad0;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    sget-object p0, Lq70;->W:Lq70;

    .line 47
    .line 48
    if-ne p1, p0, :cond_3

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_3
    :goto_0
    check-cast p1, Ljava/lang/Boolean;

    .line 52
    .line 53
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    if-eqz p0, :cond_4

    .line 58
    .line 59
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    if-eqz p0, :cond_5

    .line 64
    .line 65
    const-string p0, "applyScreenFlash: ScreenFlashListener completed"

    .line 66
    .line 67
    invoke-static {v4, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 68
    .line 69
    .line 70
    goto :goto_1

    .line 71
    :cond_4
    invoke-static {}, Lzi3;->j()Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    if-eqz p0, :cond_5

    .line 76
    .line 77
    new-instance p0, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    const-string p1, "applyScreenFlash: ScreenFlashListener completion timed out after "

    .line 80
    .line 81
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p0, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string p1, " ms"

    .line 88
    .line 89
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 97
    .line 98
    .line 99
    :cond_5
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 100
    .line 101
    return-object p0
.end method
