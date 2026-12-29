.class public final Lgu0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:J

.field public final synthetic Y:Lhu0;

.field public final synthetic Z:Lv23;

.field public final synthetic a0:Lp30;


# direct methods
.method public constructor <init>(Lq60;JLhu0;Lv23;Lp30;)V
    .locals 0

    .line 1
    iput-wide p2, p0, Lgu0;->X:J

    .line 2
    .line 3
    iput-object p4, p0, Lgu0;->Y:Lhu0;

    .line 4
    .line 5
    iput-object p5, p0, Lgu0;->Z:Lv23;

    .line 6
    .line 7
    iput-object p6, p0, Lgu0;->a0:Lp30;

    .line 8
    .line 9
    const/4 p2, 0x2

    .line 10
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Lgu0;

    .line 2
    .line 3
    iget-object v5, p0, Lgu0;->Z:Lv23;

    .line 4
    .line 5
    iget-object v6, p0, Lgu0;->a0:Lp30;

    .line 6
    .line 7
    iget-wide v2, p0, Lgu0;->X:J

    .line 8
    .line 9
    iget-object v4, p0, Lgu0;->Y:Lhu0;

    .line 10
    .line 11
    move-object v1, p2

    .line 12
    invoke-direct/range {v0 .. v6}, Lgu0;-><init>(Lq60;JLhu0;Lv23;Lp30;)V

    .line 13
    .line 14
    .line 15
    return-object v0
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
    invoke-virtual {p0, p1, p2}, Lgu0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lgu0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lgu0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-boolean v0, p0, Lgu0;->W:Z

    .line 2
    .line 3
    iget-wide v1, p0, Lgu0;->X:J

    .line 4
    .line 5
    const/4 v3, 0x1

    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    if-ne v0, v3, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 11
    .line 12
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
    const/4 p0, 0x0

    .line 20
    return-object p0

    .line 21
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    iput-boolean v3, p0, Lgu0;->W:Z

    .line 25
    .line 26
    invoke-static {v1, v2, p0}, Lhz3;->a(JLht2;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    sget-object v0, Lq70;->W:Lq70;

    .line 31
    .line 32
    if-ne p1, v0, :cond_2

    .line 33
    .line 34
    return-object v0

    .line 35
    :cond_2
    :goto_0
    const-string p1, "CXCP"

    .line 36
    .line 37
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_3

    .line 42
    .line 43
    new-instance v0, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string v3, "triggerAutoCancel: auto-canceling after "

    .line 46
    .line 47
    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, " ms"

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    :cond_3
    iget-object p1, p0, Lgu0;->Z:Lv23;

    .line 66
    .line 67
    iget-object v0, p0, Lgu0;->a0:Lp30;

    .line 68
    .line 69
    iget-object p0, p0, Lgu0;->Y:Lhu0;

    .line 70
    .line 71
    invoke-virtual {p0, p1, v0}, Lhu0;->d(Lv23;Lp30;)Lad0;

    .line 72
    .line 73
    .line 74
    sget-object p0, Ln13;->a:Ln13;

    .line 75
    .line 76
    return-object p0
.end method
