.class public final synthetic Lkb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldn;


# instance fields
.field public final synthetic W:Llb1;

.field public final synthetic X:Ljava/util/concurrent/Executor;

.field public final synthetic Y:Lcd1;

.field public final synthetic Z:Landroid/graphics/Matrix;

.field public final synthetic a0:Lcd1;

.field public final synthetic b0:Landroid/graphics/Rect;

.field public final synthetic c0:Leb1;


# direct methods
.method public synthetic constructor <init>(Llb1;Ljava/util/concurrent/Executor;Lcd1;Landroid/graphics/Matrix;Lcd1;Landroid/graphics/Rect;Leb1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lkb1;->W:Llb1;

    .line 5
    .line 6
    iput-object p2, p0, Lkb1;->X:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    iput-object p3, p0, Lkb1;->Y:Lcd1;

    .line 9
    .line 10
    iput-object p4, p0, Lkb1;->Z:Landroid/graphics/Matrix;

    .line 11
    .line 12
    iput-object p5, p0, Lkb1;->a0:Lcd1;

    .line 13
    .line 14
    iput-object p6, p0, Lkb1;->b0:Landroid/graphics/Rect;

    .line 15
    .line 16
    iput-object p7, p0, Lkb1;->c0:Leb1;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final s(Lcn;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-object v1, p0, Lkb1;->W:Llb1;

    .line 2
    .line 3
    iget-object v9, p0, Lkb1;->X:Ljava/util/concurrent/Executor;

    .line 4
    .line 5
    iget-object v2, p0, Lkb1;->Y:Lcd1;

    .line 6
    .line 7
    iget-object v3, p0, Lkb1;->Z:Landroid/graphics/Matrix;

    .line 8
    .line 9
    iget-object v4, p0, Lkb1;->a0:Lcd1;

    .line 10
    .line 11
    iget-object v5, p0, Lkb1;->b0:Landroid/graphics/Rect;

    .line 12
    .line 13
    iget-object v6, p0, Lkb1;->c0:Leb1;

    .line 14
    .line 15
    :try_start_0
    new-instance v0, Lq91;
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_1

    .line 16
    .line 17
    const/4 v8, 0x1

    .line 18
    move-object v7, p1

    .line 19
    :try_start_1
    invoke-direct/range {v0 .. v8}, Lq91;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    invoke-interface {v9, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_1 .. :try_end_1} :catch_0

    .line 23
    .line 24
    .line 25
    goto :goto_2

    .line 26
    :catch_0
    move-exception v0

    .line 27
    :goto_0
    move-object p0, v0

    .line 28
    goto :goto_1

    .line 29
    :catch_1
    move-exception v0

    .line 30
    move-object v7, p1

    .line 31
    goto :goto_0

    .line 32
    :goto_1
    if-eq v4, v2, :cond_0

    .line 33
    .line 34
    invoke-interface {v4}, Lqd1;->close()V

    .line 35
    .line 36
    .line 37
    :cond_0
    invoke-virtual {v7, p0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 38
    .line 39
    .line 40
    :goto_2
    const-string p0, "analyzeImage"

    .line 41
    .line 42
    return-object p0
.end method
