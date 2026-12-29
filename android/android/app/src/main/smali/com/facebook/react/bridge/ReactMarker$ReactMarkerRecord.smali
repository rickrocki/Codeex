.class final Lcom/facebook/react/bridge/ReactMarker$ReactMarkerRecord;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/bridge/ReactMarker;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ReactMarkerRecord"
.end annotation


# instance fields
.field private final markerName:Ljava/lang/String;

.field private final markerTime:J


# direct methods
.method public constructor <init>(Ljava/lang/String;J)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/bridge/ReactMarker$ReactMarkerRecord;->markerName:Ljava/lang/String;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/facebook/react/bridge/ReactMarker$ReactMarkerRecord;->markerTime:J

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final getMarkerName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/bridge/ReactMarker$ReactMarkerRecord;->markerName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkerTime()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/bridge/ReactMarker$ReactMarkerRecord;->markerTime:J

    .line 2
    .line 3
    return-wide v0
.end method
