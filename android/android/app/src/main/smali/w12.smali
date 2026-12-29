.class public final Lw12;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ldc2;

.field public final b:Lir0;

.field public final c:Landroid/content/Context;

.field public d:Lr91;

.field public e:Ljava/util/concurrent/Executor;

.field public f:Z

.field public g:Z


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ldc2;Lir0;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lw12;->a:Ldc2;

    .line 8
    .line 9
    iput-object p3, p0, Lw12;->b:Lir0;

    .line 10
    .line 11
    invoke-static {p1}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lw12;->c:Landroid/content/Context;

    .line 19
    .line 20
    return-void
.end method
