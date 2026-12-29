.class public final synthetic Lvs2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:I

.field public final synthetic Y:I

.field public final synthetic Z:Landroid/view/View;


# direct methods
.method public synthetic constructor <init>(IIILandroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lvs2;->W:I

    .line 5
    .line 6
    iput p2, p0, Lvs2;->X:I

    .line 7
    .line 8
    iput p3, p0, Lvs2;->Y:I

    .line 9
    .line 10
    iput-object p4, p0, Lvs2;->Z:Landroid/view/View;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget v0, p0, Lvs2;->Y:I

    .line 2
    .line 3
    iget-object v1, p0, Lvs2;->Z:Landroid/view/View;

    .line 4
    .line 5
    iget v2, p0, Lvs2;->W:I

    .line 6
    .line 7
    iget p0, p0, Lvs2;->X:I

    .line 8
    .line 9
    invoke-static {v2, p0, v0, v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->a(IIILandroid/view/View;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
