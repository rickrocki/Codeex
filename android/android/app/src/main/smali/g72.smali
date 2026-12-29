.class public final Lg72;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:Lpc2;

.field public final synthetic X:Lpc2;

.field public final synthetic Y:Lpc2;


# direct methods
.method public constructor <init>(Lpc2;Lpc2;Lpc2;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lg72;->W:Lpc2;

    .line 2
    .line 3
    iput-object p2, p0, Lg72;->X:Lpc2;

    .line 4
    .line 5
    iput-object p3, p0, Lg72;->Y:Lpc2;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lg72;

    .line 2
    .line 3
    iget-object v0, p0, Lg72;->X:Lpc2;

    .line 4
    .line 5
    iget-object v1, p0, Lg72;->Y:Lpc2;

    .line 6
    .line 7
    iget-object p0, p0, Lg72;->W:Lpc2;

    .line 8
    .line 9
    invoke-direct {p1, p0, v0, v1, p2}, Lg72;-><init>(Lpc2;Lpc2;Lpc2;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Ln13;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lg72;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lg72;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lg72;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    return-object p1
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lg72;->W:Lpc2;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iput-object v0, p1, Lpc2;->W:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p1, p0, Lg72;->X:Lpc2;

    .line 10
    .line 11
    iput-object v0, p1, Lpc2;->W:Ljava/lang/Object;

    .line 12
    .line 13
    iget-object p0, p0, Lg72;->Y:Lpc2;

    .line 14
    .line 15
    iput-object v0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 16
    .line 17
    sget-object p0, Ln13;->a:Ln13;

    .line 18
    .line 19
    return-object p0
.end method
