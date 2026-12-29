.class public final Lwt0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function3;


# instance fields
.field public W:B

.field public synthetic X:Ljt0;

.field public synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Lon;


# direct methods
.method public constructor <init>(Lon;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lwt0;->Z:Lon;

    .line 2
    .line 3
    const/4 p1, 0x3

    .line 4
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    check-cast p1, Ljt0;

    .line 2
    .line 3
    check-cast p3, Lq60;

    .line 4
    .line 5
    new-instance v0, Lwt0;

    .line 6
    .line 7
    iget-object p0, p0, Lwt0;->Z:Lon;

    .line 8
    .line 9
    invoke-direct {v0, p0, p3}, Lwt0;-><init>(Lon;Lq60;)V

    .line 10
    .line 11
    .line 12
    iput-object p1, v0, Lwt0;->X:Ljt0;

    .line 13
    .line 14
    iput-object p2, v0, Lwt0;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    sget-object p0, Ln13;->a:Ln13;

    .line 17
    .line 18
    invoke-virtual {v0, p0}, Lwt0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lwt0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x1

    .line 6
    sget-object v4, Lq70;->W:Lq70;

    .line 7
    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    if-eq v0, v3, :cond_1

    .line 11
    .line 12
    if-ne v0, v2, :cond_0

    .line 13
    .line 14
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 19
    .line 20
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-object v1

    .line 24
    :cond_1
    iget-object v0, p0, Lwt0;->X:Ljt0;

    .line 25
    .line 26
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    iget-object v0, p0, Lwt0;->X:Ljt0;

    .line 34
    .line 35
    iget-object p1, p0, Lwt0;->Y:Ljava/lang/Object;

    .line 36
    .line 37
    iput-object v0, p0, Lwt0;->X:Ljt0;

    .line 38
    .line 39
    iput-byte v3, p0, Lwt0;->W:B

    .line 40
    .line 41
    iget-object v3, p0, Lwt0;->Z:Lon;

    .line 42
    .line 43
    invoke-virtual {v3, p1, p0}, Lon;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    if-eq p1, v4, :cond_3

    .line 48
    .line 49
    :goto_0
    iput-object v1, p0, Lwt0;->X:Ljt0;

    .line 50
    .line 51
    iput-byte v2, p0, Lwt0;->W:B

    .line 52
    .line 53
    invoke-interface {v0, p1, p0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    if-ne p0, v4, :cond_4

    .line 58
    .line 59
    :cond_3
    return-object v4

    .line 60
    :cond_4
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 61
    .line 62
    return-object p0
.end method
