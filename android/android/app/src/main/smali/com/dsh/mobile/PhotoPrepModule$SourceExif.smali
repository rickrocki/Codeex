.class final Lcom/dsh/mobile/PhotoPrepModule$SourceExif;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/PhotoPrepModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SourceExif"
.end annotation


# instance fields
.field private final orientation:I

.field private final takenAt:Ljava/lang/Double;


# direct methods
.method public constructor <init>(ILjava/lang/Double;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->orientation:I

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->takenAt:Ljava/lang/Double;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getOrientation()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->orientation:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTakenAt()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->takenAt:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method
