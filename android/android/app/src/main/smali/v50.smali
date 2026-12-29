.class public final Lv50;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lix1;


# static fields
.field public static final X:Lv50;


# instance fields
.field public final W:Lud1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lv50;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lv50;-><init>(Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lv50;->X:Lv50;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lxf2;->e(Ljava/lang/Object;)Lud1;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    iput-object p1, p0, Lv50;->W:Lud1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final f(Ljava/util/concurrent/Executor;Lhx1;)V
    .locals 2

    .line 1
    new-instance v0, Lv5;

    .line 2
    .line 3
    const/16 v1, 0xc

    .line 4
    .line 5
    invoke-direct {v0, p0, p2, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lv50;->W:Lud1;

    .line 9
    .line 10
    invoke-virtual {p0, v0, p1}, Lud1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final p()Lom1;
    .locals 0

    .line 1
    iget-object p0, p0, Lv50;->W:Lud1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final y(Lhx1;)V
    .locals 0

    .line 1
    return-void
.end method
