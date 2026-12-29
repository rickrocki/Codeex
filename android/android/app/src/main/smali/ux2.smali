.class public final synthetic Lux2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/modules/toast/ToastModule;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:I

.field public final synthetic Z:I

.field public final synthetic a0:I

.field public final synthetic b0:I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/modules/toast/ToastModule;Ljava/lang/String;IIII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lux2;->W:Lcom/facebook/react/modules/toast/ToastModule;

    .line 5
    .line 6
    iput-object p2, p0, Lux2;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput p3, p0, Lux2;->Y:I

    .line 9
    .line 10
    iput p4, p0, Lux2;->Z:I

    .line 11
    .line 12
    iput p5, p0, Lux2;->a0:I

    .line 13
    .line 14
    iput p6, p0, Lux2;->b0:I

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget v4, p0, Lux2;->a0:I

    .line 2
    .line 3
    iget v5, p0, Lux2;->b0:I

    .line 4
    .line 5
    iget-object v0, p0, Lux2;->W:Lcom/facebook/react/modules/toast/ToastModule;

    .line 6
    .line 7
    iget-object v1, p0, Lux2;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget v2, p0, Lux2;->Y:I

    .line 10
    .line 11
    iget v3, p0, Lux2;->Z:I

    .line 12
    .line 13
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/modules/toast/ToastModule;->b(Lcom/facebook/react/modules/toast/ToastModule;Ljava/lang/String;IIII)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
