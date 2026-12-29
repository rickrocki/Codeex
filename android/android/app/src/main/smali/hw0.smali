.class public abstract Lhw0;
.super Lfw0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Landroid/app/Activity;

.field public final X:Landroid/content/Context;

.field public final Y:Landroid/os/Handler;

.field public final Z:Lqw0;


# direct methods
.method public constructor <init>(Landroidx/fragment/app/r;)V
    .locals 1

    .line 1
    new-instance v0, Landroid/os/Handler;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/os/Handler;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p1, p0, Lhw0;->W:Landroid/app/Activity;

    .line 10
    .line 11
    iput-object p1, p0, Lhw0;->X:Landroid/content/Context;

    .line 12
    .line 13
    iput-object v0, p0, Lhw0;->Y:Landroid/os/Handler;

    .line 14
    .line 15
    new-instance p1, Lqw0;

    .line 16
    .line 17
    invoke-direct {p1}, Landroidx/fragment/app/x;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lhw0;->Z:Lqw0;

    .line 21
    .line 22
    return-void
.end method
