.class public final Lkk1;
.super Lgo2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Lq60;


# direct methods
.method public constructor <init>(Lg70;Lkotlin/jvm/functions/Function2;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, p1, v0}, Ll;-><init>(Lg70;Z)V

    .line 3
    .line 4
    .line 5
    check-cast p2, Leh;

    .line 6
    .line 7
    invoke-virtual {p2, p0, p0}, Leh;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iput-object p1, p0, Lkk1;->a0:Lq60;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final Z()V
    .locals 2

    .line 1
    iget-object v0, p0, Lkk1;->a0:Lq60;

    .line 2
    .line 3
    :try_start_0
    invoke-static {v0}, Lvh3;->b(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sget-object v1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-static {v0, v1}, Lso1;->c(Lq60;Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :catchall_0
    move-exception v0

    .line 14
    invoke-static {p0, v0}, Lwx3;->a(Ll;Ljava/lang/Throwable;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    throw p0
.end method
