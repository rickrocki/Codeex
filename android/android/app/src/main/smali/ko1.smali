.class public final Lko1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lp30;

.field public final synthetic X:Llo1;


# direct methods
.method public constructor <init>(Lp30;Llo1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lko1;->W:Lp30;

    .line 5
    .line 6
    iput-object p2, p0, Lko1;->X:Llo1;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    check-cast p1, Ljava/lang/Throwable;

    .line 2
    .line 3
    iget-object p1, p0, Lko1;->X:Llo1;

    .line 4
    .line 5
    iget-object v0, p1, Llo1;->g0:Lp30;

    .line 6
    .line 7
    iget-object p0, p0, Lko1;->W:Lp30;

    .line 8
    .line 9
    if-ne p0, v0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    iput-object p0, p1, Llo1;->g0:Lp30;

    .line 13
    .line 14
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 15
    .line 16
    return-object p0
.end method
